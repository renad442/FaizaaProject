import type { RawDebtor } from '@/api/customers';
import type { RawInvoice } from '@/api/invoices';
import type { Customer, Order } from '@/types/customer';
import { normalizePhoneForWhatsApp } from '@/utils/phone';

// No DueDate field exists on invoices — dueDate stays blank for API-sourced customers until
// credit-term days are confirmed as available (still open, see PLAN.md §3). The reminder
// badge logic already treats a blank dueDate as "Scheduled".
export function mapDebtorToCustomer(raw: RawDebtor): Customer {
  return {
    id: raw.AccNo,
    name: raw.CompanyName,
    phone: raw.Phone1 ? normalizePhoneForWhatsApp(raw.Phone1) : '',
    creditLimit: raw.CreditLimit,
    currentBalance: raw.Outstanding,
    creditAgingDays: 0,
    dueDate: '',
    orders: [],
  };
}

function isUnpaid(invoice: RawInvoice): boolean {
  return invoice.Outstanding > 0 && invoice.Cancelled !== 'T';
}

function mapInvoiceToOrder(invoice: RawInvoice): Order {
  return {
    id: invoice.DocNo,
    date: invoice.DocDate,
    amount: invoice.FinalTotal ?? invoice.NetTotal ?? 0,
  };
}

function daysSince(dateStr: string, now: Date): number {
  const diffTime = now.getTime() - new Date(dateStr).getTime();
  return Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
}

// creditAgingDays = age (in days) of the oldest unpaid invoice, derived rather than stored
// (see PLAN.md §3, "Aging computation").
export function mergeInvoicesIntoCustomers(
  customers: Customer[],
  invoices: RawInvoice[],
  now: Date = new Date(),
): Customer[] {
  const invoicesByDebtor = new Map<string, RawInvoice[]>();
  for (const invoice of invoices) {
    if (invoice.Cancelled === 'T') continue;
    const list = invoicesByDebtor.get(invoice.DebtorCode) ?? [];
    list.push(invoice);
    invoicesByDebtor.set(invoice.DebtorCode, list);
  }

  return customers.map((customer) => {
    const customerInvoices = invoicesByDebtor.get(customer.id) ?? [];
    const orders = customerInvoices
      .slice()
      .sort((a, b) => new Date(a.DocDate).getTime() - new Date(b.DocDate).getTime())
      .map(mapInvoiceToOrder);

    const unpaid = customerInvoices.filter(isUnpaid);
    const creditAgingDays = unpaid.length
      ? Math.max(...unpaid.map((invoice) => daysSince(invoice.DocDate, now)))
      : 0;

    return { ...customer, orders, creditAgingDays };
  });
}

// Bulk-fetch + client-side grouping, not one GetInvoice call per customer (see PLAN.md §3,
// "Fetch strategy") — the store calls this once with both result sets already in hand.
export function buildCustomersFromApi(
  rawDebtors: RawDebtor[],
  rawInvoices: RawInvoice[],
  now: Date = new Date(),
): Customer[] {
  return mergeInvoicesIntoCustomers(rawDebtors.map(mapDebtorToCustomer), rawInvoices, now);
}
