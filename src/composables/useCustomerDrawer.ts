import { ref } from 'vue';
import type { Customer } from '@/types/customer';

const selectedCustomer = ref<Customer | null>(null);

function openCustomerDrawer(customer: Customer) {
  selectedCustomer.value = customer;
}

function closeCustomerDrawer() {
  selectedCustomer.value = null;
}

export function useCustomerDrawer() {
  return { selectedCustomer, openCustomerDrawer, closeCustomerDrawer };
}
