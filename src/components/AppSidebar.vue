<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { Users, LayoutDashboard, Wallet, Settings, LogOut } from '@lucide/vue';
import { useCustomersStore } from '@/stores/customersStore';
import { useUiStore } from '@/stores/uiStore';

const customersStore = useCustomersStore();
const uiStore = useUiStore();
const { customers, stats } = storeToRefs(customersStore);

const navLinks = [
  { to: { name: 'dashboard' }, label: 'Dashboard Overview', icon: LayoutDashboard },
  { to: { name: 'customers' }, label: 'Customer Directory', icon: Users },
  { to: { name: 'credit' }, label: 'Credit Monitoring', icon: Wallet },
  { to: { name: 'settings' }, label: 'Global Rules', icon: Settings },
];

function signOut() {
  uiStore.showToast('Signing out simulated successfully.');
}
</script>

<template>
  <aside
    class="w-64 bg-slate-950 text-slate-300 flex flex-col border-r border-slate-800 shrink-0 select-none"
  >
    <div class="p-6 flex items-center gap-3 text-white shrink-0">
      <div class="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-600/30">
        <Users class="w-5 h-5 text-white" stroke-width="2.5" />
      </div>
      <div>
        <h1 class="font-extrabold text-lg tracking-tight leading-none">HSMSB Portal</h1>
        <span class="text-[10px] text-indigo-400 font-bold uppercase tracking-wider"
          >CRM & CREDIT</span
        >
      </div>
    </div>

    <nav class="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto dark-scroll">
      <RouterLink
        v-for="link in navLinks"
        :key="link.label"
        v-slot="{ isActive, navigate }"
        :to="link.to"
        custom
      >
        <button
          class="flex items-center gap-3 w-full p-3 rounded-xl transition-all duration-200 text-sm font-medium"
          :class="
            isActive
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
              : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
          "
          @click="navigate"
        >
          <component :is="link.icon" class="w-5 h-5" />
          <span>{{ link.label }}</span>
          <span
            v-if="link.label === 'Customer Directory'"
            class="ml-auto text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-bold"
          >
            {{ customers.length }}
          </span>
          <span
            v-if="link.label === 'Credit Monitoring'"
            class="ml-auto text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-full font-bold"
          >
            {{ stats.over30DaysCredit }}
          </span>
        </button>
      </RouterLink>
    </nav>

    <div class="p-4 border-t border-slate-900 shrink-0 bg-slate-950/60">
      <div class="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
        <div class="flex items-center justify-between text-slate-400 text-[10px] mb-1">
          <span>DB SYNC STATUS</span>
          <span class="text-emerald-400 font-bold">ONLINE</span>
        </div>
        <div class="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
          <div class="bg-emerald-500 h-full w-full"></div>
        </div>
      </div>
      <button
        class="flex items-center gap-3 w-full p-3 mt-3 rounded-lg text-slate-400 hover:bg-rose-950/20 hover:text-rose-400 transition-colors text-sm font-medium"
        @click="signOut"
      >
        <LogOut class="w-4 h-4" />
        <span>Sign Out</span>
      </button>
    </div>
  </aside>
</template>
