<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { Settings } from '@lucide/vue';
import { useCustomersStore } from '@/stores/customersStore';
import { useUiStore } from '@/stores/uiStore';

const customersStore = useCustomersStore();
const uiStore = useUiStore();
const { rules } = storeToRefs(customersStore);

function reset() {
  customersStore.resetCustomers();
  uiStore.showToast('Ledger database reset to default values.');
}

function save() {
  uiStore.showToast('Settings saved successfully!');
}
</script>

<template>
  <div class="space-y-6 max-w-3xl mx-auto">
    <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <div class="flex items-center gap-3 mb-6">
        <div class="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
          <Settings class="w-5 h-5" />
        </div>
        <div>
          <h3 class="font-bold text-slate-800 text-sm">Automated Outreach & Trigger Settings</h3>
          <p class="text-xs text-slate-500">
            Tune systemic behaviors for payment reminders and WhatsApp parameters.
          </p>
        </div>
      </div>

      <div class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase mb-2"
            >WhatsApp Follow-up Template</label
          >
          <textarea
            v-model="rules.whatsappTemplate"
            rows="4"
            class="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700"
          ></textarea>
          <p class="text-[10px] text-slate-400 mt-1">
            Variables:
            <code class="bg-slate-100 px-1 py-0.5 rounded text-indigo-600 font-bold">{name}</code>,
            <code class="bg-slate-100 px-1 py-0.5 rounded text-indigo-600 font-bold"
              >{last_order_date}</code
            >,
            <code class="bg-slate-100 px-1 py-0.5 rounded text-indigo-600 font-bold">{amount}</code>
          </p>
        </div>

        <div class="grid grid-cols-2 gap-4 pt-2">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase mb-2"
              >Aging Risk Threshold (Warn)</label
            >
            <div class="relative">
              <input
                v-model.number="rules.warningThreshold"
                type="number"
                class="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <span
                class="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400"
                >Days</span
              >
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase mb-2">
              Aging Risk Threshold (Critical)
            </label>
            <div class="relative">
              <input
                v-model.number="rules.criticalThreshold"
                type="number"
                class="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <span
                class="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400"
                >Days</span
              >
            </div>
          </div>
        </div>

        <div class="pt-4 border-t border-slate-100 flex justify-end gap-2">
          <button
            class="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
            @click="reset"
          >
            Reset Demo Data
          </button>
          <button
            class="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-md shadow-indigo-100"
            @click="save"
          >
            Save Rule Matrix
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
