import { http } from '@/api/http';

// Header fields only — IVDTL[] line-item detail exists on the real response but the CRM
// doesn't need it (see PLAN.md §3). `DebtorCode` is the join key back to `Debtor.AccNo`.
export interface RawInvoice {
  DocNo: string;
  DocDate: string;
  FinalTotal?: number;
  NetTotal?: number;
  Outstanding: number;
  Cancelled: 'T' | 'F';
  DocStatus?: string;
  DebtorCode: string;
  [key: string]: unknown;
}

export interface InvoiceFilter {
  DateFrom?: string;
  DateTo?: string;
  RecordCount?: number;
}

// Fetch once in bulk (date-windowed) and group client-side by DebtorCode — never call this
// per-customer, that's an N+1 (see PLAN.md §3). Bulk-fetch + grouping is a store-level
// concern, wired up in Phase 3's customersStore.
export async function getInvoices(filter: InvoiceFilter): Promise<RawInvoice[]> {
  const { data } = await http.post<RawInvoice[]>('/api/Invoice/GetInvoice', filter);
  return data;
}
