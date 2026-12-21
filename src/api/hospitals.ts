/**
 * โรงพยาบาล / ศูนย์บริการ — FT-HOS · REQ-HOS-001..006
 * master ของแพทย์ (สังกัดได้หลายแห่ง) และคนไข้ (สังกัด 1 แห่ง)
 */
export interface HospitalRef {
  id: string;
  name: string;
  healthRegion: number | null;
}

export interface HospitalView extends HospitalRef {
  province: string | null;
  address: string | null;
  phone: string | null;
  /** จำนวนแพทย์ที่สังกัด (ยังไม่ถูกลบ) */
  doctorCount: number;
  /** จำนวนคนไข้ที่สังกัด (ยังไม่ถูกลบ) */
  patientCount: number;
  /** จำนวนใบงานทั้งหมดของหน่วยนี้ */
  orderCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface HospitalInput {
  name: string;
  healthRegion?: number | null;
  province?: string | null;
  address?: string | null;
  phone?: string | null;
}
