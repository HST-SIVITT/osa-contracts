/** สถานะการรับงานของแพทย์ (พร้อม/ไม่พร้อม) — REQ-DOC-006 */
export const Availability = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
} as const;
export type Availability = (typeof Availability)[keyof typeof Availability];

/** สถานะการผูก LINE ของ profile — REQ-LIN-010 */
export const LineLinkStatus = {
  LINE_UNLINKED: 'LINE_UNLINKED',
  LINE_LINKED: 'LINE_LINKED',
} as const;
export type LineLinkStatus = (typeof LineLinkStatus)[keyof typeof LineLinkStatus];

/**
 * ประเภทเจ้าของบัญชี LINE — REQ-LIN-011
 * OSA มีแค่แพทย์ที่เชื่อม LINE ได้ (คนไข้ไม่มีส่วนเชื่อมต่อ LINE — REQ-PAT-005)
 * เผื่อขยายในอนาคต: เพิ่มค่าใหม่ที่นี่แล้วเพิ่มแถวใน `OWNER_TYPE_CHANNEL`
 */
export const OwnerType = {
  DOCTOR: 'DOCTOR',
} as const;
export type OwnerType = (typeof OwnerType)[keyof typeof OwnerType];
export const OWNER_TYPES: readonly OwnerType[] = Object.values(OwnerType);
