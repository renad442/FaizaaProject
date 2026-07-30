<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useRoute } from 'vue-router';
import { Search } from '@lucide/vue';
import { useCustomersStore } from '@/stores/customersStore';

const route = useRoute();
const { searchTerm } = storeToRefs(useCustomersStore());

const title = computed(() => (route.meta.title as string) ?? '');
</script>

<template>
  <header
    class="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0"
  >
    <div class="flex items-center gap-2">
      <h2 class="text-lg font-bold text-slate-800">{{ title }}</h2>
      <span class="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">MYR (RM)</span>
    </div>

    <div class="flex items-center gap-4 flex-1 justify-end max-w-xl">
      <div class="relative w-full max-w-xs">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
        <input
          v-model="searchTerm"
          type="text"
          placeholder="Search account name or phone..."
          class="w-full pl-9 pr-4 py-1.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50 hover:bg-slate-50 transition"
        />
      </div>
      <div
        class="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white font-bold text-xs shadow-md shadow-indigo-200"
      >
        MY
      </div>
    </div>
  </header>
</template>
