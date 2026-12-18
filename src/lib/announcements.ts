/** Placeholders staff can put in an announcement; each one is filled in per tenant. */
export const ANNOUNCEMENT_FIELDS = ['first_name', 'flat', 'property'] as const;
export type AnnouncementField = (typeof ANNOUNCEMENT_FIELDS)[number];

/** Replaces every `{first_name}`, `{flat}` and `{property}` in `message`. Unknown `{words}` are left alone. */
export function fillAnnouncement(message: string, values: Record<AnnouncementField, string>): string {
  return message.replace(/\{(first_name|flat|property)\}/g, (_, key: AnnouncementField) => values[key]);
}
