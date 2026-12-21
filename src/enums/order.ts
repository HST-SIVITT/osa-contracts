/**
 * ใบงาน Tele Consult — สถานะ · ลำดับ · การเปลี่ยนสถานะ
 * แหล่งความจริงเดียว: `docs/10-domain/02-order-state-machine.md` (REQ-ORD-030..035)
 *
 * ⚠️ ถ้าจะเพิ่ม/แก้สถานะ → แก้เอกสารก่อน แล้วแก้ที่นี่ + `ui/status-colors.ts` + locales ให้ตรงกัน
 */
export const OrderStatus = {
  /** รอยืนยันนัดหมาย — ยังไม่ยืนยันวัน/เวลากับแพทย์ทั้งสองฝ่าย */
  PENDING_CONFIRMATION: 'PENDING_CONFIRMATION',
  /** นัดหมายแล้ว — สถานะตั้งต้นของใบงานใหม่ (REQ-ORD-031) */
  APPOINTED: 'APPOINTED',
  /** เสร็จสิ้น — การปรึกษาเสร็จสิ้นแล้ว */
  COMPLETED: 'COMPLETED',
  /** ยกเลิก */
  CANCELLED: 'CANCELLED',
} as const;
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

/** ลำดับที่ใช้แสดงผล (legend · ตัวกรอง · dashboard) */
export const ORDER_STATUSES: readonly OrderStatus[] = [
  OrderStatus.PENDING_CONFIRMATION,
  OrderStatus.APPOINTED,
  OrderStatus.COMPLETED,
  OrderStatus.CANCELLED,
];

/** สถานะตั้งต้นของใบงานใหม่ — REQ-ORD-031 */
export const ORDER_STATUS_DEFAULT: OrderStatus = OrderStatus.APPOINTED;

/** สถานะที่เลือกได้ตอน "สร้าง" ใบงาน — REQ-ORD-031 */
export const ORDER_INITIAL_STATUSES: readonly OrderStatus[] = [
  OrderStatus.APPOINTED,
  OrderStatus.PENDING_CONFIRMATION,
];

/**
 * การเปลี่ยนสถานะที่อนุญาต — REQ-ORD-032
 * COMPLETED → APPOINTED และ CANCELLED → … มีไว้แก้กรณีกดผิด (ทุกครั้งถูกบันทึกลงประวัติ)
 */
export const ORDER_TRANSITIONS: Readonly<Record<OrderStatus, readonly OrderStatus[]>> = {
  [OrderStatus.PENDING_CONFIRMATION]: [OrderStatus.APPOINTED, OrderStatus.CANCELLED],
  [OrderStatus.APPOINTED]: [
    OrderStatus.PENDING_CONFIRMATION,
    OrderStatus.COMPLETED,
    OrderStatus.CANCELLED,
  ],
  [OrderStatus.COMPLETED]: [OrderStatus.APPOINTED],
  [OrderStatus.CANCELLED]: [OrderStatus.PENDING_CONFIRMATION, OrderStatus.APPOINTED],
};

export function canTransitionOrder(from: OrderStatus, to: OrderStatus): boolean {
  return ORDER_TRANSITIONS[from]?.includes(to) ?? false;
}

/** ยกเลิกต้องมีเหตุผลเสมอ — REQ-ORD-033 */
export function orderStatusRequiresNote(to: OrderStatus): boolean {
  return to === OrderStatus.CANCELLED;
}

/** ใบงานที่ยัง "มีนัด" อยู่ (ใช้กับ dashboard / ปฏิทิน / การส่งนัดหมาย) */
export function isOrderActive(status: OrderStatus): boolean {
  return status === OrderStatus.PENDING_CONFIRMATION || status === OrderStatus.APPOINTED;
}

export function isOrderStatus(value: unknown): value is OrderStatus {
  return typeof value === 'string' && (ORDER_STATUSES as readonly string[]).includes(value);
}

/** วิธีเลือกเวลานัด — เหมือนฟอร์มใบงานของ hst (REQ-ORD-012) */
export const AppointmentTimeMode = {
  /** เลือกจาก slot เวลาที่ตั้งไว้ในเมนูตั้งค่า */
  SLOT: 'SLOT',
  /** พิมพ์เวลาเอง */
  CUSTOM: 'CUSTOM',
} as const;
export type AppointmentTimeMode = (typeof AppointmentTimeMode)[keyof typeof AppointmentTimeMode];

/** ที่มาของลิงก์ห้องประชุม — REQ-ORD-013 */
export const TeleLinkMode = {
  /** สร้างอัตโนมัติจากรหัสใบงาน (หน้า /tele ของระบบ) */
  AUTO: 'AUTO',
  /** ใช้ลิงก์ภายนอก (Zoom / Meet / Teams ฯลฯ) */
  EXTERNAL: 'EXTERNAL',
} as const;
export type TeleLinkMode = (typeof TeleLinkMode)[keyof typeof TeleLinkMode];

/** แพทย์สองฝ่ายในใบงาน — ใช้กับการส่งนัดหมาย/ลิงก์ห้องประชุม (REQ-ORD-040) */
export const OrderDoctorRole = {
  /** แพทย์ผู้รับการปรึกษา (แพทย์เจ้าของไข้ อยู่กับคนไข้) */
  PROVIDER: 'PROVIDER',
  /** แพทย์ที่ปรึกษา (ผู้เชี่ยวชาญ) */
  CONSULTANT: 'CONSULTANT',
} as const;
export type OrderDoctorRole = (typeof OrderDoctorRole)[keyof typeof OrderDoctorRole];

export const ORDER_DOCTOR_ROLES: readonly OrderDoctorRole[] = [
  OrderDoctorRole.PROVIDER,
  OrderDoctorRole.CONSULTANT,
];

/** ผลการส่งนัดหมายเข้า LINE ของแพทย์แต่ละคน — REQ-ORD-041 */
export const AppointmentNotifyState = {
  NOT_SENT: 'NOT_SENT',
  SENT: 'SENT',
  FAILED: 'FAILED',
  /** แพทย์ยังไม่ได้เชื่อม LINE — ส่งไม่ได้ */
  NO_LINE: 'NO_LINE',
} as const;
export type AppointmentNotifyState =
  (typeof AppointmentNotifyState)[keyof typeof AppointmentNotifyState];

/** ความยาวสูงสุดของ field ข้อความในใบงาน */
export const ORDER_NOTE_MAX_LENGTH = 2000;
export const ORDER_STATUS_NOTE_MAX_LENGTH = 1000;
export const ORDER_EXTERNAL_URL_MAX_LENGTH = 1000;

/**
 * ตัวกรอง "คนไข้" ในรายการใบงาน — OSA-8.9.2 (คนไข้ไม่บังคับ · ระบุภายหลังได้)
 * `MISSING` = ใบงานที่ยังไม่ได้ระบุคนไข้ · `ASSIGNED` = ระบุแล้ว · ไม่ส่ง = ทั้งหมด
 */
export const OrderPatientFilter = {
  MISSING: 'MISSING',
  ASSIGNED: 'ASSIGNED',
} as const;
export type OrderPatientFilter = (typeof OrderPatientFilter)[keyof typeof OrderPatientFilter];
export const ORDER_PATIENT_FILTERS: readonly OrderPatientFilter[] = [
  OrderPatientFilter.MISSING,
  OrderPatientFilter.ASSIGNED,
];
