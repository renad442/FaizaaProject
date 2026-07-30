<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { CheckCircle } from '@lucide/vue';
import { useUiStore } from '@/stores/uiStore';

const { toast } = storeToRefs(useUiStore());
</script>

<template>
  <Transition
    enter-active-class="transition ease-out duration-200"
    enter-from-class="opacity-0 translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition ease-in duration-150"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="toast.show"
      class="fixed bottom-6 right-6 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs border border-slate-800 z-50"
    >
      <CheckCircle class="text-emerald-400 w-4 h-4 shrink-0" stroke-width="2.5" />
      <span>{{ toast.message }}</span>
    </div>
  </Transition>
</template>
