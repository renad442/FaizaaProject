import { defineStore } from 'pinia';
import { reactive, ref } from 'vue';
import type { Customer } from '@/types/customer';

export const useUiStore = defineStore('ui', () => {
  const toast = reactive({
    show: false,
    message: '',
  });
  let hideTimeoutId: ReturnType<typeof setTimeout> | undefined;

  function showToast(message: string) {
    toast.message = message;
    toast.show = true;
    if (hideTimeoutId) clearTimeout(hideTimeoutId);
    hideTimeoutId = setTimeout(() => {
      toast.show = false;
    }, 3500);
  }

  const selectedCustomer = ref<Customer | null>(null);

  function openCustomerDrawer(customer: Customer) {
    selectedCustomer.value = customer;
  }

  function closeCustomerDrawer() {
    selectedCustomer.value = null;
  }

  const isAddCustomerModalOpen = ref(false);

  function openAddCustomerModal() {
    isAddCustomerModalOpen.value = true;
  }

  function closeAddCustomerModal() {
    isAddCustomerModalOpen.value = false;
  }

  return {
    toast,
    showToast,
    selectedCustomer,
    openCustomerDrawer,
    closeCustomerDrawer,
    isAddCustomerModalOpen,
    openAddCustomerModal,
    closeAddCustomerModal,
  };
});
