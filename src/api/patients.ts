import type { HospitalRef } from './hospitals';

/** คนไข้ — FT-PAT · REQ-PAT-001..006 (ไม่มีการเชื่อม LINE) */
export interface PatientView {
  id: string;
  fullName: string;
  hn: string | null;
  hospitalId: string;
  hospital: HospitalRef | null;
  phone: string | null;
  note: string | null;
  orderCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface PatientInput {
  fullName: string;
  hn?: string | null;
  hospitalId: string;
  phone?: string | null;
  note?: string | null;
}

export const PATIENT_NAME_MAX_LENGTH = 200;
export const PATIENT_HN_MAX_LENGTH = 50;
export const PATIENT_PHONE_MAX_LENGTH = 30;
export const PATIENT_NOTE_MAX_LENGTH = 1000;
