<script setup lang="ts">
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { X } from '@lucide/vue';
import { useCustomersStore } from '@/stores/customersStore';
import { useUiStore } from '@/stores/uiStore';
import type { NewCustomerInput } from '@/types/customer';

const customersStore = useCustomersStore();
const uiStore = useUiStore();
const { isAddCustomerModalOpen } = storeToRefs(uiStore);

function emptyForm(): NewCustomerInput {
  return {
    name: '',
    phone: '601',
    creditLimit: 25000,
    currentBalance: 0,
    creditAgingDays: 0,
    dueDate: '2026-07-01',
  };
}

const form = ref<NewCustomerInput>(emptyForm());

function close() {
  uiStore.closeAddCustomerModal();
}

function submit() {
  if (!form.value.name || !form.value.phone) return;

  customersStore.addCustomer(form.value);
  uiStore.showToast(`Account "${form.value.name}" successfully created.`);
  form.value = emptyForm();
  close();
}
</script>

<template>
  <Transition
    enter-active-class="transition ease-out duration-200"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition ease-in duration-150"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isAddCustomerModalOpen"
      class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 lg:p-12 z-50"
      @click.self="close"
    >
      <div
        class="bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-full"
      >
        <div class="p-6 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
          <h3 class="font-bold text-slate-800 text-sm">Add New Customer Account</h3>
          <button class="text-slate-400 hover:text-rose-500" @click="close">
            <X class="w-5 h-5" />
          </button>
        </div>
        <form class="p-6 space-y-4" @submit.prevent="submit">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase mb-1"
              >Account / Client Name</label
            >
            <input
              v-model="form.name"
              type="text"
              required
              placeholder="E.g., Mega Corp Sdn Bhd"
              class="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase mb-1"
              >WhatsApp Phone Number</label
            >
            <input
              v-model="form.phone"
              type="text"
              required
              placeholder="E.g., 60123456789"
              class="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase mb-1"
                >Credit Limit (RM)</label
              >
              <input
                v-model.number="form.creditLimit"
                type="number"
                required
                class="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase mb-1"
                >Current Balance (RM)</label
              >
              <input
                v-model.number="form.currentBalance"
                type="number"
                required
                class="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase mb-1"
                >Aging Days</label
              >
              <input
                v-model.number="form.creditAgingDays"
                type="number"
                required
                class="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Due Date</label>
              <input
                v-model="form.dueDate"
                type="date"
                required
                class="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div class="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <button
              type="button"
              class="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2.5 rounded-xl transition"
              @click="close"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-md shadow-indigo-100"
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  </Transition>
</template>
