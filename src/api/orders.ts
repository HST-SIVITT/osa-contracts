import type {
  AppointmentNotifyState,
  AppointmentTimeMode,
  OrderDoctorRole,
  OrderStatus,
  TeleLinkMode,
} from '../enums/order';
import type { LineLinkStatus } from '../enums/profile';
import type { HospitalRef } from './hospitals';

/** ใบงาน Tele consult — FT-ORD · REQ-ORD-001..040 */
export interface OrderDoctorRef {
  id: string;
  fullName: string;
  staffCode: string | null;
  phone: string | null;
  lineLinkStatus: LineLinkStatus;
  /** ถูกลบไปแล้ว (ใบงานยังเก็บชื่อไว้แสดง) */
  deleted: boolean;
}

export interface OrderPatientRef {
  id: string;
  fullName: string;
  hn: string | null;
  phone: string | null;
  deleted: boolean;
}

export interface OrderNotifyView {
  role: OrderDoctorRole;
  state: AppointmentNotifyState;
  sentAt: string | null;
  error: string | null;
}

export interface OrderListItemView {
  id: string;
  code: string;
  status: OrderStatus;
  teleAppointmentAt: string;
  timeMode: AppointmentTimeMode;
  teleLinkMode: TeleLinkMode;
  providerDoctor: OrderDoctorRef;
  consultantDoctor: OrderDoctorRef;
  /** `null` = ยังไม่ได้ระบุคนไข้ (คนไข้ไม่บังคับ · ระบุภายหลังได้ — OSA-8.9.2) */
  patient: OrderPatientRef | null;
  hospital: HospitalRef | null;
  note: string | null;
  notify: { provider: OrderNotifyView; consultant: OrderNotifyView };
  createdAt: string;
  updatedAt: string;
}

export interface OrderStatusHistoryView {
  id: string;
  fromStatus: OrderStatus | null;
  toStatus: OrderStatus;
  note: string | null;
  changedBy: { id: string; name: string } | null;
  changedAt: string;
}

export interface OrderNotificationLogView {
  id: string;
  role: OrderDoctorRole;
  doctorName: string;
  success: boolean;
  error: string | null;
  sentBy: { id: string; name: string } | null;
  sentAt: string;
}

/** ลิงก์ของแต่ละฝั่งแพทย์ */
export interface OrderTeleLinkPair {
  provider: string | null;
  consultant: string | null;
}

export interface OrderView extends OrderListItemView {
  /**
   * ลิงก์ภายนอกของฝั่งแพทย์ผู้รับการปรึกษา
   * @deprecated คงไว้ให้ของเดิม — ใช้ `externalTeleUrls` (แยกสองฝั่ง) แทน
   */
  externalTeleUrl: string | null;
  /** ลิงก์ภายนอกของแต่ละฝั่ง — ตั้งแยกกันได้ · โหมด AUTO = `null` ทั้งคู่ (OSA-9.11) */
  externalTeleUrls: OrderTeleLinkPair;
  /**
   * ลิงก์เข้าห้องของแต่ละฝั่ง (ลิงก์สั้น `/r/{token}` หรือ URL ภายนอก)
   * @deprecated คงไว้ให้ของเดิม — ใช้ `teleShareLinks` + `teleTargetLinks` แทน
   */
  teleLinks: OrderTeleLinkPair;
  /**
   * ลิงก์แชร์ (ลิงก์ตัวกลาง `/r/{token}`) — **คงที่ตลอดอายุใบงาน** · ปุ่มในการ์ด LINE ใช้ลิงก์นี้
   * แล้วพาไป `teleTargetLinks` ล่าสุดตอนกด · `null` = ยังไม่ได้ตั้ง URL สาธารณะของระบบ — OSA-8.9.3
   */
  teleShareLinks: OrderTeleLinkPair;
  /** ลิงก์จริงเบื้องหลัง (ห้องของระบบ หรือ ลิงก์ภายนอก) — เปลี่ยนได้โดยไม่ต้องส่งลิงก์แชร์ใหม่ */
  teleTargetLinks: OrderTeleLinkPair;
  providerFee: number | null;
  consultantFee: number | null;
  createdBy: { id: string; name: string } | null;
  updatedBy: { id: string; name: string } | null;
  history: OrderStatusHistoryView[];
  notifications: OrderNotificationLogView[];
}

export interface OrderCalendarEntry {
  id: string;
  code: string;
  status: OrderStatus;
  teleAppointmentAt: string;
  providerName: string;
  consultantName: string;
  /** `null` = ยังไม่ได้ระบุคนไข้ */
  patientName: string | null;
}

export interface OrderInput {
  providerDoctorId: string;
  consultantDoctorId: string;
  /** ไม่บังคับ — ไม่ส่ง/`null` ตอนสร้าง = ยังไม่ระบุคนไข้ · `null` ตอนแก้ไข = นำคนไข้ออก (OSA-8.9.2) */
  patientId?: string | null;
  /** ISO datetime */
  teleAppointmentAt: string;
  timeMode: AppointmentTimeMode;
  teleLinkMode: TeleLinkMode;
  /** ลิงก์ภายนอกเดียวใช้ทั้งสองฝั่ง (รูปแบบเดิม) — ถูกใช้กับฝั่งที่ไม่ได้ส่งช่องแยกมา */
  externalTeleUrl?: string | null;
  /** ลิงก์ภายนอกของแพทย์ผู้รับการปรึกษา (OSA-9.11) */
  externalProviderTeleUrl?: string | null;
  /** ลิงก์ภายนอกของแพทย์ที่ปรึกษา (OSA-9.11) */
  externalConsultantTeleUrl?: string | null;
  note?: string | null;
  /** เฉพาะตอนสร้าง — ค่าเริ่มต้น APPOINTED */
  status?: OrderStatus;
}

/** เปลี่ยน "ลิงก์จริง" อย่างเดียวจากหน้า view (`PATCH /orders/:id`) — ลิงก์แชร์เดิมใช้ต่อได้ */
export type OrderTeleLinkInput = Pick<
  OrderInput,
  'teleLinkMode' | 'externalTeleUrl' | 'externalProviderTeleUrl' | 'externalConsultantTeleUrl'
>;

/**
 * ผลของ `POST /orders/:id/tele-links/refresh` (OSA-9.12) — สร้างลิงก์จริงใหม่ตาม
 * ตั้งค่า → URL link consult ล่าสุด · ลิงก์แชร์ไม่เปลี่ยน
 */
export interface OrderTeleLinkRefreshResult {
  /** `false` = ลิงก์จริงตรงกับการตั้งค่าล่าสุดอยู่แล้ว */
  changed: boolean;
  teleTargetLinks: OrderTeleLinkPair;
}

export interface OrderStatusInput {
  status: OrderStatus;
  note?: string | null;
}

export interface SendAppointmentInput {
  roles: OrderDoctorRole[];
}

export interface SendAppointmentResultItem {
  role: OrderDoctorRole;
  state: AppointmentNotifyState;
  error: string | null;
}

export interface SendAppointmentResult {
  results: SendAppointmentResultItem[];
}
