import { ref, computed } from 'vue';
import type { Customer, NewCustomerInput, Rules } from '@/types/customer';
import { DEFAULT_CUSTOMERS, DEFAULT_RULES } from '@/mocks/customers';
import { getDaysSinceLastOrder } from '@/utils/customerMetrics';

// Module-level singleton: shared mock data across views until Phase 3 moves this into a Pinia store.
const customers = ref<Customer[]>(structuredClone(DEFAULT_CUSTOMERS));
const rules = ref<Rules>({ ...DEFAULT_RULES });
const searchTerm = ref('');

const filteredCustomers = computed(() => {
  if (!searchTerm.value) return customers.value;
  const query = searchTerm.value.toLowerCase();
  return customers.value.filter(
    (c) => c.name.toLowerCase().includes(query) || c.phone.includes(query),
  );
});

const stats = computed(() => {
  const totalReceivable = customers.value.reduce((sum, c) => sum + c.currentBalance, 0);
  const over30DaysCredit = customers.value.filter(
    (c) => c.creditAgingDays > rules.value.warningThreshold && c.currentBalance > 0,
  ).length;
  const over60DaysCredit = customers.value.filter(
    (c) => c.creditAgingDays > rules.value.criticalThreshold && c.currentBalance > 0,
  ).length;
  const followUpNeeded = customers.value.filter((c) => getDaysSinceLastOrder(c) > 30).length;

  return { totalReceivable, followUpNeeded, over30DaysCredit, over60DaysCredit };
});

function addCustomer(input: NewCustomerInput) {
  const mockOrder = {
    id: `ORD${Math.floor(100 + Math.random() * 900)}`,
    date: '2026-06-10',
    amount: input.currentBalance > 0 ? input.currentBalance : 1000,
  };

  customers.value.unshift({
    id: customers.value.length + 1,
    name: input.name,
    phone: input.phone,
    creditLimit: input.creditLimit,
    currentBalance: input.currentBalance,
    creditAgingDays: input.creditAgingDays,
    dueDate: input.dueDate || '2026-07-01',
    orders: [mockOrder],
  });
}

function resetCustomers() {
  customers.value = structuredClone(DEFAULT_CUSTOMERS);
}

export function useCustomers() {
  return {
    customers,
    rules,
    searchTerm,
    filteredCustomers,
    stats,
    addCustomer,
    resetCustomers,
  };
}
