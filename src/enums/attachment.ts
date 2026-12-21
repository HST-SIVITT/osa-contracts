/** ที่เก็บไฟล์ — S3 จริง หรือดิสก์ในเครื่อง (โหมดพัฒนา เมื่อยังไม่ได้ตั้งค่า S3) */
export const StorageDriver = {
  S3: 'S3',
  LOCAL: 'LOCAL',
} as const;
export type StorageDriver = (typeof StorageDriver)[keyof typeof StorageDriver];

/** เจ้าของไฟล์แนบ — REQ-NFR-004 */
export const AttachmentOwnerType = {
  /** ไฟล์ที่แอดมินส่งจากหน้าแชท */
  CHAT_OUTBOUND_FILE: 'CHAT_OUTBOUND_FILE',
  /** ไฟล์แนบตอนอัปเดตสถานะใบงาน */
  ORDER_STATUS_ATTACHMENT: 'ORDER_STATUS_ATTACHMENT',
} as const;
export type AttachmentOwnerType = (typeof AttachmentOwnerType)[keyof typeof AttachmentOwnerType];

export const ATTACHMENT_OWNER_TYPES = Object.values(
  AttachmentOwnerType,
) as readonly AttachmentOwnerType[];

export const ATTACHMENT_ACCEPTED_MIME: Readonly<Record<AttachmentOwnerType, readonly string[]>> = {
  [AttachmentOwnerType.CHAT_OUTBOUND_FILE]: ['image/jpeg', 'image/png', 'application/pdf'],
  [AttachmentOwnerType.ORDER_STATUS_ATTACHMENT]: [
    'image/jpeg',
    'image/png',
    'image/webp',
    'application/pdf',
  ],
};

export const ATTACHMENT_MIME_EXTENSION: Readonly<Record<string, string>> = {
  'application/pdf': 'pdf',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

export function isImageMime(mime: string): boolean {
  return mime.startsWith('image/');
}

export const ORDER_STATUS_ATTACHMENT_MAX_FILES_DEFAULT = 10;
export const ORDER_STATUS_ATTACHMENT_MAX_FILES_HARD_CAP = 30;
