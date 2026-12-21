import type { LiffPage, LineChannel } from '../enums/line';
import type { LineLinkStatus, OwnerType } from '../enums/profile';
import type { OrderDoctorRole, OrderStatus } from '../enums/order';

/** ตัวตนจาก LINE ID token หลัง server verify กับ LINE แล้วเท่านั้น (REQ-SEC-030) */
export interface VerifiedLineIdentity {
  channel: LineChannel;
  lineUserId: string;
  displayName: string | null;
  pictureUrl: string | null;
}

/** ค่าที่หน้า LIFF ต้องรู้ก่อน init SDK — มีแค่ LIFF ID (เปิดเผยอยู่แล้วใน URL) */
export interface LiffPageConfig {
  channel: LineChannel;
  page: LiffPage;
  liffId: string;
}

/**
 * ลิงก์/QR เชื่อมต่อบัญชี LINE รายบุคคล — REQ-LIN-012
 * `token` ถูกส่งกลับ **ครั้งเดียวตอนสร้าง** (server เก็บเฉพาะ hash)
 * `url` เป็น null เมื่อยังไม่ได้กรอก LIFF ID ของหน้าเชื่อมต่อ
 */
export interface LineLinkTokenView {
  token: string;
  url: string | null;
  channel: LineChannel;
  ownerType: OwnerType;
  ownerId: string;
  expiresAt: string;
}

export const LINE_LINK_TOKEN_PARAM = 'linkToken';
export const LIFF_STATE_PARAM = 'liff.state';

/** ขั้นยืนยันตัวตนก่อนผูกบัญชี — ไม่ใช้ token ทิ้ง และไม่มีข้อมูลของ profile ปลายทาง */
export interface LiffLinkVerifyView {
  lineUserId: string;
  displayName: string | null;
  pictureUrl: string | null;
  ownerType: OwnerType;
  /** true = ต้องกรอกรหัสประจำตัวให้ตรงกับ record ปลายทางก่อนจึงจะผูกได้ */
  staffCodeRequired: boolean;
}

export interface LiffLinkConfirmView {
  ownerType: OwnerType;
  ownerName: string;
  displayName: string | null;
  pictureUrl: string | null;
}

/** ข้อมูลบัญชี LINE ที่ผูกกับ profile — แสดงในหน้า view แพทย์ (REQ-DOC-021) */
export interface LineAccountSummaryView {
  id: string;
  channel: LineChannel;
  lineUserId: string | null;
  displayName: string | null;
  pictureUrl: string | null;
  status: LineLinkStatus;
  linkedAt: string | null;
}

/** นัดหมายของแพทย์ในหน้า LIFF "นัดหมายของฉัน" — REQ-LIN-021 */
export interface LiffDoctorAppointmentView {
  id: string;
  code: string;
  status: OrderStatus;
  role: OrderDoctorRole;
  teleAppointmentAt: string | null;
  patientName: string;
  hospitalName: string | null;
  counterpartName: string | null;
  teleUrl: string | null;
}

export interface LiffDoctorProfileView {
  id: string;
  fullName: string;
  displayName: string | null;
  pictureUrl: string | null;
  upcoming: LiffDoctorAppointmentView[];
  recent: LiffDoctorAppointmentView[];
}
