import { AppointmentNotifyState, OrderStatus } from '../enums/order';
import { DoctorRole } from '../enums/doctor';

/**
 * สีสถานะใบงานตั้งต้น — docs/10-domain/02-order-state-machine.md §2
 * ปรับได้ในเมนูตั้งค่า → สีสถานะใบงาน (ค่าที่นี่เป็นค่า fallback เมื่อยังไม่เคยตั้ง)
 */
export const ORDER_STATUS_COLORS: Readonly<Record<OrderStatus, string>> = {
  PENDING_CONFIRMATION: '#F59E0B',
  APPOINTED: '#2563EB',
  COMPLETED: '#16A34A',
  CANCELLED: '#DC2626',
} as const;

/** สีของสถานะผ่าน CSS variable (ค่าที่ตั้งในเมนูตั้งค่าถูกฉีดเป็น `--status-*` ที่ `<body>`) */
export function orderStatusColor(status: OrderStatus): string {
  return `var(--status-${status.toLowerCase().replaceAll('_', '-')}, ${ORDER_STATUS_COLORS[status]})`;
}

export function orderStatusLabelKey(status: OrderStatus): string {
  return `order.status.${status}`;
}

/** สีป้ายประเภทงานของแพทย์ */
export const DOCTOR_ROLE_COLORS: Readonly<Record<DoctorRole, string>> = {
  PROVIDER: '#0F766E',
  CONSULTANT: '#7C3AED',
} as const;

/** สีสถานะการส่งนัดหมายเข้า LINE */
export const APPOINTMENT_NOTIFY_COLORS: Readonly<Record<AppointmentNotifyState, string>> = {
  NOT_SENT: '#9CA3AF',
  SENT: '#16A34A',
  FAILED: '#DC2626',
  NO_LINE: '#F59E0B',
} as const;
