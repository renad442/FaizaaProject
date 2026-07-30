// Real AutoCount debtor phones are local format ("0139550353"), not the mock data's
// "60123456789" — apply this once at raw→domain mapping time so every consumer (WhatsApp
// links, display) sees the same canonical shape (see PLAN.md §3, "Phone format gotcha").
export function normalizePhoneForWhatsApp(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  const withoutLeadingZero = digits.replace(/^0+/, '');
  return withoutLeadingZero.startsWith('60') ? withoutLeadingZero : `60${withoutLeadingZero}`;
}
