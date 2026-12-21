import type { OrderStatus } from '../enums/order';
import type { OrderListItemView } from './orders';

/** Dashboard — FT-DSH · REQ-DSH-001..006 */
export interface DashboardSummaryView {
  generatedAt: string;
  totals: {
    orders: number;
    doctors: number;
    providers: number;
    consultants: number;
    patients: number;
    hospitals: number;
    lineLinkedDoctors: number;
  };
  today: {
    date: string;
    appointments: number;
    completed: number;
    pending: number;
  };
  byStatus: Record<OrderStatus, number>;
  /** 14 วันข้างหน้า (รวมวันนี้) — จำนวนนัด Tele ที่ยังไม่ยกเลิก */
  upcomingDays: { date: string; count: number }[];
  /** นัดถัดไป (ยังไม่เสร็จ/ยกเลิก) เรียงตามเวลา */
  nextAppointments: OrderListItemView[];
  /** ใบงานที่ยังไม่ได้ส่งนัดหมายให้แพทย์ครบทั้ง 2 ฝั่ง */
  unsentNotifications: number;
  topConsultants: { id: string; fullName: string; count: number }[];
  byHospital: { id: string; name: string; count: number }[];
}
