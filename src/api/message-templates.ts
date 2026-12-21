import { LineChannel, MessageTemplateKey } from '../enums/line';

/**
 * แม่แบบข้อความอัตโนมัติทุกตัวตาม F03.1 — `REQ-SET-010` [MUST]
 *
 * ตารางนี้เป็น **แหล่งความจริงเดียว** ของ "template ตัวนี้มีช่องอะไร ยาวได้เท่าไร ใส่ตัวแปรอะไรได้บ้าง"
 * ทั้ง 3 ฝั่งอ่านจากที่นี่ ห้ามเขียนซ้ำ:
 *   - API  → ตรวจ payload ตอนบันทึก (`PATCH /message-templates/:key`) และตรวจซ้ำก่อนส่งเข้า LINE
 *   - CMS  → สร้างช่องกรอกในหน้า "ข้อความอัตโนมัติ" โดยไม่ต้องรู้จัก template เป็นราย ๆ
 *   - seed → migration ใส่ค่าเริ่มต้นตามช่องชุดเดียวกัน
 *
 * เพิ่ม template ใหม่ = เพิ่ม key ใน `MessageTemplateKey` + แถวที่นี่ + seed ใน migration
 * **ไม่ต้องแก้หน้าเว็บ** (หน้าแก้ข้อความวนจากตารางนี้)
 */

/** ชนิดช่องกรอก — คุมแค่รูปแบบ input ฝั่ง CMS ไม่ได้เปลี่ยนวิธีเก็บ (ทุกช่องเก็บเป็น string) */
export const MessageTemplateFieldKind = {
  /** ข้อความยาวหลายบรรทัด → textarea */
  TEXT: 'TEXT',
  /** ข้อความบรรทัดเดียว (หัวข้อ/label/ปุ่ม) → input */
  LINE: 'LINE',
} as const;
export type MessageTemplateFieldKind =
  (typeof MessageTemplateFieldKind)[keyof typeof MessageTemplateFieldKind];

export interface MessageTemplateFieldSpec {
  /** ชื่อ property ใน JSON `content` — ใช้เป็นส่วนท้ายของคีย์ i18n ด้วย */
  name: string;
  kind: MessageTemplateFieldKind;
  /** เพดานความยาวตามข้อจำกัดจริงของ LINE Messaging API (ดูหมายเหตุแต่ละค่าด้านล่าง) */
  maxLength: number;
  /**
   * ตัวแปรที่พิมพ์ในช่องนี้ได้ เขียนในรูป `{name}` — ช่องที่ไม่ประกาศไว้ใส่ตัวแปรไม่ได้เลย
   * ผู้ใช้จะลบตัวแปรออกก็ได้ (ไม่บังคับให้มีครบ) แต่ตัวแปรที่ระบบไม่รู้จักต้องถูกปฏิเสธตอนบันทึก
   * ไม่งั้นข้อความจะไปโผล่เป็น `{foo}` ดิบ ๆ ในแชตของคนไข้
   */
  placeholders?: readonly string[];
}

export interface MessageTemplateDefinition {
  key: MessageTemplateKey;
  /**
   * OA ที่ใช้ส่งข้อความนี้ — คอลัมน์ `message_templates.channel` เก็บ "ช่องทางหลัก" = ตัวแรกของ array นี้
   * `Q-048` (ตอบแล้ว 2026-09-04) — ตอนนี้ทุกแม่แบบมีช่องทางเดียว เพราะ `appointment.tele`
   * ถูกแยกเป็น `.patient` / `.technician` แล้ว · array ยังคงไว้เผื่อแม่แบบหลายช่องทางในอนาคต
   */
  channels: readonly LineChannel[];
  /** true = ส่งเป็น Flex Message → ต้องมีช่อง `altText` เสมอ */
  flex: boolean;
  fields: readonly MessageTemplateFieldSpec[];
  /**
   * `CR-056` · `REQ-SET-056` — แม่แบบตัวนี้ **เปิด/ปิดได้** จากหน้า "ตั้งค่า → ข้อความอัตโนมัติ"
   *
   * ปิด = ระบบ **ไม่ส่งข้อความตัวนี้เลย** (ไม่ใช่ส่งข้อความว่าง) · ช่องข้อความยังแก้ได้ตามปกติ
   * ไม่ประกาศ (undefined) = ส่งเสมอเหมือนเดิม — ห้ามเปลี่ยนพฤติกรรมของแม่แบบที่ไม่ได้ประกาศไว้
   *
   * ⚠️ สวิตช์เก็บที่คอลัมน์ `message_templates.enabled` **ไม่ใช่ใน `content`**
   *    (ทุกช่องใน `content` เป็นช่องบังคับ · ข้อควรระวังข้อ 304) และไม่ใช่แถวในตาราง `settings`
   *    (ADR-083) · ค่าตั้งต้นของทุกแถว = `true` เพื่อให้ไซต์เดิมไม่เปลี่ยนพฤติกรรมเองตอน deploy
   */
  toggleable?: boolean;
}

/** เพดานความยาวของ LINE — ประกาศเป็นค่าคงที่เพื่อไม่ให้ตัวเลขกระจายอยู่ในหลายไฟล์ */
export const LINE_TEXT_MAX = 5_000;
/** `altText` ของ Flex/Template message ยาวได้ 400 ตัวอักษร ยาวกว่านี้ LINE ปฏิเสธทั้งชุด */
export const LINE_ALT_TEXT_MAX = 400;
/** label ของปุ่ม (action.label) ยาวได้ 20 ตัวอักษร */
export const LINE_BUTTON_LABEL_MAX = 20;

const line = (
  name: string,
  maxLength: number,
  placeholders?: readonly string[],
): MessageTemplateFieldSpec => ({
  name,
  kind: MessageTemplateFieldKind.LINE,
  maxLength,
  ...(placeholders ? { placeholders } : {}),
});

const text = (
  name: string,
  maxLength: number,
  placeholders?: readonly string[],
): MessageTemplateFieldSpec => ({
  name,
  kind: MessageTemplateFieldKind.TEXT,
  maxLength,
  ...(placeholders ? { placeholders } : {}),
});

const altText = (placeholders?: readonly string[]) => line('altText', LINE_ALT_TEXT_MAX, placeholders);

/**
 * `CR-054` · `REQ-SRQ-029` — ข้อความที่ถูกส่ง **แทนคนไข้** เมื่อกดปุ่มในการ์ดต้อนรับ
 * เป็นข้อความในห้องแชทจริง ไม่ใช่ label บนการ์ด → สั้น ๆ พอให้แอดมินกวาดตาเห็นว่า "คนไข้ active"
 *
 * ⚠️ `CR-057` — คำนี้กลายเป็น **ตัวจับคู่** ด้วย: ระบบตอบการ์ด "เชื่อมต่อบัญชี" เมื่อเห็น
 *    ข้อความขาเข้าตรงกับค่านี้เป๊ะ ๆ (`REQ-SRQ-030`) · และเป็น `text` ของ message action
 *    ซึ่ง LINE จำกัดไว้ 300 ตัวอักษร — เพดาน 100 ที่นี่จึงยังปลอดภัยเสมอ
 */
export const LINE_ACTIVATION_MESSAGE_MAX = 100;

/** ความยาวของ label/หัวข้อในการ์ด — ไม่ใช่ข้อจำกัดของ LINE แต่กันข้อความล้นการ์ดบนมือถือ */
const LABEL_MAX = 40;
const HEADING_MAX = 80;

/**
 * ช่องของการ์ด "แจ้งเตือน Tele" — ใช้ร่วมกันทั้งแถวคนไข้และแถว Technician (`Q-048`)
 * โครงการ์ดเหมือนกันทุกช่อง ต่างกันแค่ **ข้อความที่ผู้ดูแลกรอก** จึงประกอบ Flex ด้วยฟังก์ชันเดียวได้
 */
/**
 * การ์ดนัดหมาย Tele ของแพทย์ — REQ-ORD-040 · REQ-SET-061
 * ทุกคำบนการ์ด (หัวข้อ · label · ปุ่ม) แก้ได้จากเมนูตั้งค่า → ข้อความอัตโนมัติ
 * placeholder ที่ใช้ได้: `{doctorName}` `{counterpartName}` `{patientName}` `{orderCode}` `{hospitalName}`
 */
const APPOINTMENT_TELE_FIELDS: readonly MessageTemplateFieldSpec[] = [
  line('headerTitle', HEADING_MAX, ['orderCode']),
  line('greetingLine', HEADING_MAX, ['doctorName']),
  line('labelPatient', LABEL_MAX),
  line('labelHospital', LABEL_MAX),
  line('labelCounterpart', LABEL_MAX),
  line('labelDate', LABEL_MAX),
  line('labelTime', LABEL_MAX),
  line('labelNote', LABEL_MAX),
  line('buttonLabel', LINE_BUTTON_LABEL_MAX),
  line('footerText', 100, ['sentAt']),
  altText(['doctorName', 'patientName', 'orderCode']),
];

/** ข้อความที่ระบบส่งได้ทั้งหมด — เรียงตามลำดับที่แสดงในหน้าตั้งค่า */
export const MESSAGE_TEMPLATE_DEFINITIONS: readonly MessageTemplateDefinition[] = [
  {
    key: MessageTemplateKey.APPOINTMENT_TELE_PROVIDER,
    channels: [LineChannel.DOCTOR],
    flex: true,
    fields: APPOINTMENT_TELE_FIELDS,
  },
  {
    key: MessageTemplateKey.APPOINTMENT_TELE_CONSULTANT,
    channels: [LineChannel.DOCTOR],
    flex: true,
    fields: APPOINTMENT_TELE_FIELDS,
  },
  {
    key: MessageTemplateKey.DOCTOR_WELCOME,
    channels: [LineChannel.DOCTOR],
    flex: false,
    toggleable: true,
    fields: [text('body', LINE_TEXT_MAX)],
  },
  {
    key: MessageTemplateKey.CHAT_LINE_CONNECT_DOCTOR,
    channels: [LineChannel.DOCTOR],
    flex: true,
    fields: [
      line('headerTitle', HEADING_MAX),
      text('body', 160),
      line('buttonLabel', LINE_BUTTON_LABEL_MAX),
      line('footerText', 100, ['sentAt']),
      altText(),
    ],
  },
  {
    key: MessageTemplateKey.DOCTOR_LINK_SUCCEEDED,
    channels: [LineChannel.DOCTOR],
    flex: false,
    toggleable: true,
    fields: [text('body', LINE_TEXT_MAX, ['doctorName'])],
  },
];

export function messageTemplateIsToggleable(key: MessageTemplateKey): boolean {
  return messageTemplateDefinition(key)?.toggleable === true;
}

export function messageTemplateDefinition(
  key: MessageTemplateKey,
): MessageTemplateDefinition | undefined {
  return MESSAGE_TEMPLATE_DEFINITIONS.find((definition) => definition.key === key);
}

/** แม่แบบการ์ดนัดหมายของแพทย์แต่ละฝ่าย */
export function appointmentTeleTemplateKey(role: 'PROVIDER' | 'CONSULTANT'): MessageTemplateKey {
  return role === 'CONSULTANT'
    ? MessageTemplateKey.APPOINTMENT_TELE_CONSULTANT
    : MessageTemplateKey.APPOINTMENT_TELE_PROVIDER;
}

export const APPOINTMENT_TELE_TEMPLATE_KEYS: readonly MessageTemplateKey[] = [
  MessageTemplateKey.APPOINTMENT_TELE_PROVIDER,
  MessageTemplateKey.APPOINTMENT_TELE_CONSULTANT,
];

export function messageTemplatePrimaryChannel(definition: MessageTemplateDefinition): LineChannel {
  return definition.channels[0];
}

export const MessageTemplateFieldError = {
  /** ไม่ได้ส่งช่องนี้มา หรือส่งมาเป็นค่าว่าง — ทุกช่องเป็นช่องบังคับ */
  REQUIRED: 'REQUIRED',
  /** ยาวเกิน `maxLength` */
  TOO_LONG: 'TOO_LONG',
  /** มี `{ตัวแปร}` ที่ระบบไม่รู้จักในช่องนี้ */
  UNKNOWN_PLACEHOLDER: 'UNKNOWN_PLACEHOLDER',
  /** ส่งช่องที่ template นี้ไม่มีมาด้วย */
  UNKNOWN_FIELD: 'UNKNOWN_FIELD',
} as const;
export type MessageTemplateFieldError =
  (typeof MessageTemplateFieldError)[keyof typeof MessageTemplateFieldError];

export interface MessageTemplateFieldIssue {
  field: string;
  error: MessageTemplateFieldError;
  /** ใส่มาเฉพาะ `TOO_LONG` (เพดาน) และ `UNKNOWN_PLACEHOLDER` (ชื่อตัวแปรตัวแรกที่ผิด) */
  detail?: string | number;
}

const PLACEHOLDER_PATTERN = /\{([^{}]*)\}/g;

/**
 * ตรวจ `content` ของ template หนึ่งตัวให้ครบทุกช่อง — **ใช้ตัวนี้ตัวเดียวทั้งตอนบันทึกและตอนจะส่ง**
 * คืน array ว่าง = ใช้ได้ · ไม่ throw เพื่อให้ฝั่ง API เลือก error code เองได้
 */
export function validateMessageTemplateContent(
  definition: MessageTemplateDefinition,
  content: unknown,
): MessageTemplateFieldIssue[] {
  const issues: MessageTemplateFieldIssue[] = [];
  const record: Record<string, unknown> =
    typeof content === 'object' && content !== null ? (content as Record<string, unknown>) : {};

  for (const spec of definition.fields) {
    const value = record[spec.name];
    if (typeof value !== 'string' || value.trim().length === 0) {
      issues.push({ field: spec.name, error: MessageTemplateFieldError.REQUIRED });
      continue;
    }
    if (value.length > spec.maxLength) {
      issues.push({
        field: spec.name,
        error: MessageTemplateFieldError.TOO_LONG,
        detail: spec.maxLength,
      });
      continue;
    }
    const allowed = spec.placeholders ?? [];
    for (const match of value.matchAll(PLACEHOLDER_PATTERN)) {
      const token = match[1].trim();
      if (!allowed.includes(token)) {
        issues.push({
          field: spec.name,
          error: MessageTemplateFieldError.UNKNOWN_PLACEHOLDER,
          detail: match[0],
        });
        break;
      }
    }
  }

  const known = new Set(definition.fields.map((spec) => spec.name));
  for (const name of Object.keys(record)) {
    if (!known.has(name)) {
      issues.push({ field: name, error: MessageTemplateFieldError.UNKNOWN_FIELD });
    }
  }

  return issues;
}

/**
 * แทน `{ตัวแปร}` ด้วยค่าจริง — ตัวแปรที่ไม่มีค่าให้กลายเป็นค่าว่าง ไม่ใช่ปล่อย `{foo}` ค้างไว้
 * ใช้ตอนประกอบข้อความก่อนยิง Messaging API (T-060 / T-061)
 */
export function renderMessageTemplateField(
  value: string,
  values: Readonly<Record<string, string | null | undefined>>,
): string {
  return value.replace(PLACEHOLDER_PATTERN, (_, name: string) => values[name.trim()] ?? '');
}

/** รูปแบบที่ API ส่งให้หน้า "ข้อความอัตโนมัติ" — `content` ผ่าน validate มาแล้วเสมอ */
export interface MessageTemplateView {
  key: MessageTemplateKey;
  channels: readonly LineChannel[];
  flex: boolean;
  fields: readonly MessageTemplateFieldSpec[];
  content: Record<string, string>;
  /** `CR-056` · `REQ-SET-056` — แม่แบบนี้มีสวิตช์เปิด/ปิดไหม (คัดจากตาราง definition) */
  toggleable: boolean;
  /**
   * `CR-056` · `REQ-SET-056` — สวิตช์เปิดอยู่ไหม
   * แม่แบบที่ `toggleable !== true` เป็น `true` เสมอ (ไม่มีทางปิดได้) · ยังไม่มีแถวใน DB ก็ `true`
   */
  enabled: boolean;
  /** null = ยังไม่มีแถวใน DB (ยังไม่ได้รัน migration seed) → หน้าเว็บเตือนว่าต้องรัน migration */
  updatedAt: string | null;
  /** มีค่าเมื่อ content ใน DB ใช้ไม่ได้ — หน้าเว็บเตือนให้แก้ก่อนระบบจะส่งข้อความนั้นได้ */
  issues: MessageTemplateFieldIssue[];
}
