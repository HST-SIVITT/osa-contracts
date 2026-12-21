/**
 * LINE OA ของระบบ OSA — REQ-LIN-001
 *
 * OSA มี **1 channel** (แพทย์) แต่โครงสร้างยังเป็นแบบ "ต่อ channel" เหมือน hst
 * เพื่อรองรับการเพิ่ม OA ในอนาคต (เช่น OA ของคนไข้) โดยไม่ต้องรื้อ schema/โค้ด:
 * เพิ่มค่าใน `LineChannel` + `LINE_CHANNELS` แล้วทุกหน้าตั้งค่า/แชท/webhook รองรับเอง
 *
 * ค่าใน enum ใช้เป็น path param ของ webhook ด้วย: `/webhooks/line/:channel` (ตัวพิมพ์เล็ก)
 */
export const LineChannel = {
  DOCTOR: 'DOCTOR',
} as const;
export type LineChannel = (typeof LineChannel)[keyof typeof LineChannel];

export const LINE_CHANNELS = [LineChannel.DOCTOR] as const;

/** key ข้อความอัตโนมัติ — REQ-SET-060 · ห้ามพิมพ์ string ซ้ำใน service */
export const MessageTemplateKey = {
  /** ข้อความต้อนรับเมื่อแพทย์ add LINE OA */
  DOCTOR_WELCOME: 'doctor.welcome',
  /** แจ้งแพทย์ว่าเชื่อมบัญชีสำเร็จ */
  DOCTOR_LINK_SUCCEEDED: 'doctor.linkSucceeded',
  /** การ์ด "เชื่อมต่อบัญชี" ที่แอดมินส่งจากหน้าแชท/หน้าแพทย์ */
  CHAT_LINE_CONNECT_DOCTOR: 'chat.lineConnect.doctor',
  /** การ์ดนัดหมาย Tele ของแพทย์ผู้รับการปรึกษา — REQ-ORD-040 */
  APPOINTMENT_TELE_PROVIDER: 'appointment.tele.provider',
  /** การ์ดนัดหมาย Tele ของแพทย์ที่ปรึกษา — REQ-ORD-040 */
  APPOINTMENT_TELE_CONSULTANT: 'appointment.tele.consultant',
} as const;
export type MessageTemplateKey = (typeof MessageTemplateKey)[keyof typeof MessageTemplateKey];

export const MESSAGE_TEMPLATE_KEYS = Object.values(MessageTemplateKey) as readonly MessageTemplateKey[];

/** แม่แบบการ์ดเชื่อมต่อบัญชีของ channel นั้น */
export function chatLineConnectTemplateKey(_channel: LineChannel): MessageTemplateKey {
  return MessageTemplateKey.CHAT_LINE_CONNECT_DOCTOR;
}

export const CHAT_LINE_CONNECT_TEMPLATE_KEYS: readonly MessageTemplateKey[] = [
  MessageTemplateKey.CHAT_LINE_CONNECT_DOCTOR,
];

/** แปลง path param เป็น channel โดยรับตัวพิมพ์เล็ก/ใหญ่และปฏิเสธค่าอื่น */
export function lineChannelFromPath(value: string): LineChannel | null {
  return (
    LINE_CHANNELS.find((channel) => channel.toLowerCase() === value.trim().toLowerCase()) ?? null
  );
}

/** path ของ webhook ต่อ channel (ต่อท้าย base URL ของ API) */
export function lineWebhookPath(channel: LineChannel): string {
  return `/webhooks/line/${channel.toLowerCase()}`;
}

/** path ฝั่งเว็บของ LIFF แต่ละหน้า (ยังไม่รวม base path) */
export function liffEndpointPath(channel: LineChannel, page: LiffPage): string {
  return `/liff/${channel.toLowerCase()}/${page}`;
}

export const LIFF_URL_PREFIX = 'https://liff.line.me/';

/** หน้า LIFF ที่ระบบมี — REQ-LIN-020 */
export const LiffPage = {
  /** นัดหมาย Tele ของฉัน (ปุ่มบน rich menu) */
  APPOINTMENTS: 'appointments',
  /** โปรไฟล์ของฉัน (ปุ่มบน rich menu) — OSA-9.5 */
  PROFILE: 'profile',
  /** หน้าเชื่อมต่อบัญชี (เปิดจาก QR/ลิงก์ที่แอดมินออกให้) */
  LINK: 'link',
} as const;
export type LiffPage = (typeof LiffPage)[keyof typeof LiffPage];

export const LIFF_PAGES = [LiffPage.APPOINTMENTS, LiffPage.PROFILE, LiffPage.LINK] as const;

/** หน้า LIFF ที่แต่ละ channel มีจริง — ด่านความปลอดภัยของการ verify ID token */
export const LINE_CHANNEL_LIFF_PAGES: Readonly<Record<LineChannel, readonly LiffPage[]>> = {
  [LineChannel.DOCTOR]: LIFF_PAGES,
};

/** ปุ่มของ rich menu เรียงตามลำดับ (แสดงลิงก์ให้ copy ในหน้าตั้งค่า) */
export const LINE_CHANNEL_RICH_MENU: Readonly<Record<LineChannel, readonly LiffPage[]>> = {
  [LineChannel.DOCTOR]: [LiffPage.APPOINTMENTS, LiffPage.PROFILE],
};

export function liffUrl(liffId: string | null | undefined): string | null {
  const trimmed = (liffId ?? '').trim();
  return trimmed.length > 0 ? `${LIFF_URL_PREFIX}${trimmed}` : null;
}

/** channel ของเจ้าของบัญชีแต่ละประเภท */
export const OWNER_TYPE_CHANNEL = {
  DOCTOR: LineChannel.DOCTOR,
} as const satisfies Record<string, LineChannel>;
