/**
 * แพทย์ — ประเภทงาน (REQ-DOC-003)
 * แพทย์ 1 คนเป็นได้ทั้ง 2 ประเภท จึงเก็บเป็น flag แยก 2 คอลัมน์ (`is_provider` · `is_consultant`)
 * ไม่ใช่ enum ค่าเดียว — enum นี้ใช้กับตัวกรอง/ป้าย/ค่าตอบแทนเท่านั้น
 */
export const DoctorRole = {
  /** แพทย์ผู้รับการปรึกษา (แพทย์เจ้าของไข้ ขอ Tele) */
  PROVIDER: 'PROVIDER',
  /** แพทย์ที่ปรึกษา (ผู้เชี่ยวชาญ ให้คำปรึกษา) */
  CONSULTANT: 'CONSULTANT',
} as const;
export type DoctorRole = (typeof DoctorRole)[keyof typeof DoctorRole];

export const DOCTOR_ROLES: readonly DoctorRole[] = [DoctorRole.PROVIDER, DoctorRole.CONSULTANT];

export function isDoctorRole(value: unknown): value is DoctorRole {
  return typeof value === 'string' && (DOCTOR_ROLES as readonly string[]).includes(value);
}

/** ความยาวสูงสุดของ field แพทย์ — ใช้ร่วมกันทั้ง DTO และฟอร์ม */
export const DOCTOR_NAME_MAX_LENGTH = 200;
export const DOCTOR_STAFF_CODE_MAX_LENGTH = 50;
export const DOCTOR_PHONE_MAX_LENGTH = 30;
export const DOCTOR_LINE_ID_MAX_LENGTH = 100;
export const DOCTOR_EMAIL_MAX_LENGTH = 200;
/** ค่าตอบแทนต่อเคสสูงสุด (บาท) — กันพิมพ์ศูนย์เกิน */
export const DOCTOR_FEE_MAX = 9_999_999;
/** จำนวนงานต่อวันสูงสุด */
export const DOCTOR_DAILY_CAPACITY_MAX = 999;

/** สถานะบัญชีแพทย์ — ระงับแล้วจะไม่ปรากฏในตัวเลือกของฟอร์มใบงาน (REQ-DOC-010) */
export const AccountStatus = {
  NORMAL: 'NORMAL',
  SUSPENDED: 'SUSPENDED',
} as const;
export type AccountStatus = (typeof AccountStatus)[keyof typeof AccountStatus];
export const ACCOUNT_STATUSES: readonly AccountStatus[] = [AccountStatus.NORMAL, AccountStatus.SUSPENDED];

