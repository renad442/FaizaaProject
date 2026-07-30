<script setup lang="ts">
import { ref } from 'vue';
import { Plus } from '@lucide/vue';
import CustomerTable from '@/components/CustomerTable.vue';
import AddCustomerModal from '@/components/AddCustomerModal.vue';

const isAddModalOpen = ref(false);
</script>

<template>
  <div class="space-y-4 max-w-6xl mx-auto">
    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div class="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <div>
          <h3 class="font-bold text-slate-800 text-sm">Interactive Client Ledger</h3>
          <p class="text-xs text-slate-500">
            Track purchase history, idle days, and execute direct messaging sequences.
          </p>
        </div>
        <button
          class="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition shadow-md shadow-indigo-100"
          @click="isAddModalOpen = true"
        >
          <Plus class="w-4 h-4" />
          <span>Add Account</span>
        </button>
      </div>

      <CustomerTable />
    </div>

    <AddCustomerModal v-model:open="isAddModalOpen" />
  </div>
</template>
