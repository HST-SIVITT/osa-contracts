import { HEX_COLOR_PATTERN, SettingKey } from '../api/settings';

/**
 * สีพื้นหลังของ CMS 3 ส่วน (ตั้งค่า → การแสดงผล CMS) — OSA-9.13
 * 1. `topbarBg` แถบบนทั้งแถบ รวมโลโก้/ชื่อระบบ · 2. `sidebarBg` เมนูซ้าย · 3. `contentBg` พื้นหลังเนื้อหา
 */
export interface CmsThemeView {
  topbarBg: string;
  sidebarBg: string;
  contentBg: string;
}
export type CmsThemeZone = keyof CmsThemeView;

export const CMS_THEME_ZONES: readonly CmsThemeZone[] = ['topbarBg', 'sidebarBg', 'contentBg'];

/** ค่าเริ่มต้น = หน้าตาเดิมก่อนมีเมนูนี้ (ตรงกับ `--color-surface` / `--color-page` ใน globals.css) */
export const CMS_THEME_DEFAULTS: Readonly<CmsThemeView> = {
  topbarBg: '#FFFFFF',
  sidebarBg: '#FFFFFF',
  contentBg: '#F7F8FA',
};

export const CMS_THEME_SETTING_KEYS: Readonly<Record<CmsThemeZone, string>> = {
  topbarBg: SettingKey.CMS_THEME_TOPBAR_BG,
  sidebarBg: SettingKey.CMS_THEME_SIDEBAR_BG,
  contentBg: SettingKey.CMS_THEME_CONTENT_BG,
};

/** เติมค่าที่หาย/เสียด้วยค่าเริ่มต้น — หน้าเว็บต้องไม่พังเพราะค่าสีในฐานข้อมูล */
export function resolveCmsTheme(raw: Partial<Record<CmsThemeZone, unknown>> | null | undefined): CmsThemeView {
  const pick = (zone: CmsThemeZone): string => {
    const value = raw?.[zone];
    return typeof value === 'string' && HEX_COLOR_PATTERN.test(value.trim())
      ? value.trim().toUpperCase()
      : CMS_THEME_DEFAULTS[zone];
  };
  return { topbarBg: pick('topbarBg'), sidebarBg: pick('sidebarBg'), contentBg: pick('contentBg') };
}

/**
 * โทนตัวอักษรที่อ่านออกบนพื้นสีนั้น
 * - `light` ใช้สีตัวอักษรเดิมได้ · `tinted` พื้นอ่อนแต่มีสี ต้องใช้ตัวรองเข้มขึ้น · `dark` ใช้ตัวอักษรขาว
 */
export type CmsThemeTone = 'light' | 'tinted' | 'dark';

const TEXT_PRIMARY = '#111827';
const TEXT_SECONDARY = '#6B7280';

export function cmsThemeTone(background: string): CmsThemeTone {
  if (!HEX_COLOR_PATTERN.test(background)) return 'light';
  if (contrastRatio('#FFFFFF', background) > contrastRatio(TEXT_PRIMARY, background)) return 'dark';
  return contrastRatio(TEXT_SECONDARY, background) >= 4.5 ? 'light' : 'tinted';
}

/** อัตราส่วนความต่างสีตาม WCAG 2.x (1–21) */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function luminance(hex: string): number {
  const channel = (at: number) => {
    const value = parseInt(hex.slice(at, at + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}
