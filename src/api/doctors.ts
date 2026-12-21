import type { AccountStatus } from '../enums/doctor';
import type { LineLinkStatus } from '../enums/profile';
import type { HospitalRef } from './hospitals';

/** แพทย์ — FT-DOC · REQ-DOC-001..020 */
export interface DoctorListItemView {
  id: string;
  /** ชื่อแพทย์ (ภาษาไทยเท่านั้น — REQ-DOC-001) */
  fullName: string;
  staffCode: string | null;
  isProvider: boolean;
  isConsultant: boolean;
  /** ค่าตอบแทนต่อเคส (บาท) — `null` = ยังไม่ระบุ */
  providerFee: number | null;
  consultantFee: number | null;
  maxTelePerDay: number | null;
  maxReadingPerDay: number | null;
  /** ไม่บังคับ — `null` = ยังไม่ระบุ (OSA-9.2) */
  phone: string | null;
  lineId: string | null;
  email: string | null;
  lineLinkStatus: LineLinkStatus;
  accountStatus: AccountStatus;
  hospitals: HospitalRef[];
  /** โปรไฟล์ LINE ที่เชื่อมอยู่ (รูป + ชื่อที่แสดง) — `null` = ยังไม่เชื่อมต่อ (OSA-9.8) */
  lineProfile: DoctorLineBriefView | null;
  createdAt: string;
  updatedAt: string;
}

/** โปรไฟล์ LINE แบบย่อสำหรับหน้ารายการ — ไม่มี `lineUserId` */
export interface DoctorLineBriefView {
  displayName: string | null;
  pictureUrl: string | null;
}

export interface DoctorLineProfileView {
  lineUserId: string;
  displayName: string | null;
  pictureUrl: string | null;
  linkedAt: string | null;
}

export interface DoctorWorkloadDay {
  /** `YYYY-MM-DD` ตามเวลาไทย */
  date: string;
  count: number;
}

export interface DoctorWorkloadView {
  /** เดือนที่แสดงในปฏิทิน `YYYY-MM` */
  month: string;
  today: number;
  upcoming: number;
  completed: number;
  total: number;
  asProvider: number;
  asConsultant: number;
  calendar: DoctorWorkloadDay[];
}

export interface DoctorView extends DoctorListItemView {
  line: DoctorLineProfileView | null;
  workload: DoctorWorkloadView;
}

/** แถวในตัวเลือกแพทย์ของฟอร์มใบงาน (REQ-ORD-021/022) */
export interface DoctorOptionView {
  id: string;
  fullName: string;
  staffCode: string | null;
  phone: string | null;
  isProvider: boolean;
  isConsultant: boolean;
  lineLinkStatus: LineLinkStatus;
  hospitals: HospitalRef[];
  /** จำนวนนัด Tele (ยังไม่ยกเลิก) ของวันที่ถามมา */
  dayCount: number;
  maxTelePerDay: number | null;
  /** ค่าตอบแทนต่อเคสของประเภทงานที่ขอ (`role` ใน query) */
  fee: number | null;
}

export interface DoctorInput {
  fullName: string;
  staffCode?: string | null;
  hospitalIds: string[];
  isProvider: boolean;
  isConsultant: boolean;
  providerFee?: number | null;
  consultantFee?: number | null;
  maxTelePerDay?: number | null;
  maxReadingPerDay?: number | null;
  /** ไม่บังคับ (OSA-9.2) */
  phone?: string | null;
  lineId?: string | null;
  email?: string | null;
}
