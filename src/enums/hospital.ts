/**
 * โรงพยาบาล/ศูนย์บริการ — เขตสุขภาพ + จังหวัด (REQ-HOS-002)
 *
 * เขตสุขภาพ 1–13 ตามประกาศกระทรวงสาธารณสุข (เขต 13 = กรุงเทพมหานคร)
 * เลือกจังหวัดแล้วฟอร์มเติมเขตสุขภาพให้อัตโนมัติ (ผู้ใช้ยังแก้เองได้)
 */
export const HEALTH_REGIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] as const;
export type HealthRegion = (typeof HEALTH_REGIONS)[number];

export function isHealthRegion(value: unknown): value is HealthRegion {
  return typeof value === 'number' && (HEALTH_REGIONS as readonly number[]).includes(value);
}

/** จังหวัด → เขตสุขภาพ (77 จังหวัด) — ชื่อจังหวัดเป็นภาษาไทยเพราะเป็น "ข้อมูล" ไม่ใช่ label */
export const PROVINCE_HEALTH_REGION: Readonly<Record<string, HealthRegion>> = {
  เชียงใหม่: 1, เชียงราย: 1, ลำปาง: 1, ลำพูน: 1, แม่ฮ่องสอน: 1, น่าน: 1, พะเยา: 1, แพร่: 1,
  ตาก: 2, พิษณุโลก: 2, เพชรบูรณ์: 2, สุโขทัย: 2, อุตรดิตถ์: 2,
  นครสวรรค์: 3, กำแพงเพชร: 3, พิจิตร: 3, ชัยนาท: 3, อุทัยธานี: 3,
  นนทบุรี: 4, ปทุมธานี: 4, พระนครศรีอยุธยา: 4, อ่างทอง: 4, ลพบุรี: 4, สิงห์บุรี: 4, สระบุรี: 4, นครนายก: 4,
  ราชบุรี: 5, กาญจนบุรี: 5, สุพรรณบุรี: 5, นครปฐม: 5, สมุทรสาคร: 5, สมุทรสงคราม: 5, เพชรบุรี: 5, ประจวบคีรีขันธ์: 5,
  สมุทรปราการ: 6, ชลบุรี: 6, ระยอง: 6, จันทบุรี: 6, ตราด: 6, ฉะเชิงเทรา: 6, ปราจีนบุรี: 6, สระแก้ว: 6,
  ขอนแก่น: 7, มหาสารคาม: 7, ร้อยเอ็ด: 7, กาฬสินธุ์: 7,
  อุดรธานี: 8, สกลนคร: 8, นครพนม: 8, เลย: 8, หนองคาย: 8, หนองบัวลำภู: 8, บึงกาฬ: 8,
  นครราชสีมา: 9, ชัยภูมิ: 9, บุรีรัมย์: 9, สุรินทร์: 9,
  อุบลราชธานี: 10, ศรีสะเกษ: 10, ยโสธร: 10, อำนาจเจริญ: 10, มุกดาหาร: 10,
  สุราษฎร์ธานี: 11, นครศรีธรรมราช: 11, กระบี่: 11, พังงา: 11, ภูเก็ต: 11, ระนอง: 11, ชุมพร: 11,
  สงขลา: 12, สตูล: 12, ตรัง: 12, พัทลุง: 12, ปัตตานี: 12, ยะลา: 12, นราธิวาส: 12,
  กรุงเทพมหานคร: 13,
};

/** รายชื่อจังหวัดเรียงตามตัวอักษรไทย — ใช้กับ dropdown */
export const THAI_PROVINCES: readonly string[] = Object.keys(PROVINCE_HEALTH_REGION).sort((a, b) =>
  a.localeCompare(b, 'th'),
);

export function healthRegionOfProvince(province: string | null | undefined): HealthRegion | null {
  if (!province) return null;
  return PROVINCE_HEALTH_REGION[province.trim()] ?? null;
}

export const HOSPITAL_NAME_MAX_LENGTH = 255;
export const HOSPITAL_ADDRESS_MAX_LENGTH = 1000;
export const HOSPITAL_PHONE_MAX_LENGTH = 30;
export const HOSPITAL_PROVINCE_MAX_LENGTH = 100;
