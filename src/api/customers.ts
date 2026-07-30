import { http } from '@/api/http';

// Matches the AutoCount field names verbatim — Phase 4 maps these onto the domain
// `Customer` type. `Data` is present on some responses with a fuller record nested inside;
// getDebtors() below unwraps it so callers only ever see the flat shape.
export interface RawDebtor {
  AccNo: string;
  AutoKey?: number;
  Guid?: string;
  CompanyName: string;
  Phone1?: string;
  CreditLimit: number;
  OverdueLimit?: number;
  Outstanding: number;
  IsActive: 'T' | 'F';
  LastModified?: string;
  CreatedTimeStamp?: string;
  Data?: RawDebtor[];
  [key: string]: unknown;
}

export interface DebtorFilter {
  AccNo?: string[];
  RecordCount?: number;
  DateFrom?: string;
  DateTo?: string;
  CreatedTimeFrom?: string;
  CreatedTimeTo?: string;
  LastModifiedFrom?: string;
  LastModifiedTo?: string;
}

function unwrapDebtor(record: RawDebtor): RawDebtor {
  return record.Data?.[0] ?? record;
}

export async function getDebtors(filter: DebtorFilter): Promise<RawDebtor[]> {
  const { data } = await http.post<RawDebtor[]>('/api/Debtor/GetDebtor', filter);
  return data.map(unwrapDebtor);
}

export interface CreateDebtorInput {
  CompanyName: string;
  Phone1?: string;
  CreditLimit: number;
  OverdueLimit?: number;
  [key: string]: unknown;
}

// HTTP verb assumed POST for create/update/delete, matching GetDebtor's pattern —
// not yet confirmed against the live API (see PLAN.md §3).
export async function createDebtor(input: CreateDebtorInput): Promise<RawDebtor> {
  const { data } = await http.post<RawDebtor>('/api/Debtor', input);
  return unwrapDebtor(data);
}

export interface UpdateDebtorInput {
  AccNo: string;
  [key: string]: unknown;
}

export async function updateDebtor(input: UpdateDebtorInput): Promise<RawDebtor> {
  const { data } = await http.post<RawDebtor>('/api/Debtor/UpdateDebtor', input);
  return unwrapDebtor(data);
}

// Hits a live accounting database — deliberately not wired into the UI (see PLAN.md §4).
// Prefer deactivateDebtor() for anything user-facing.
export async function deleteDebtor(accNo: string): Promise<void> {
  await http.post('/api/Debtor/DeleteDebtor', { AccNo: accNo });
}

export function deactivateDebtor(accNo: string): Promise<RawDebtor> {
  return updateDebtor({ AccNo: accNo, IsActive: 'F' });
}
