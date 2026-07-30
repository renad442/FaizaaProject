<script setup lang="ts">
import { onMounted } from 'vue';
import AppSidebar from '@/components/AppSidebar.vue';
import AppHeader from '@/components/AppHeader.vue';
import CustomerDrawer from '@/components/CustomerDrawer.vue';
import AppToast from '@/components/AppToast.vue';
import { useCustomersStore } from '@/stores/customersStore';

const customersStore = useCustomersStore();

onMounted(() => {
  void customersStore.fetchCustomers();
});
</script>

<template>
  <div class="h-screen w-full flex bg-slate-50 font-sans overflow-hidden">
    <AppSidebar />
    <div class="flex-1 flex flex-col min-w-0 overflow-hidden relative">
      <AppHeader />
      <main class="flex-1 overflow-y-auto p-6 lg:p-8">
        <RouterView />
      </main>
    </div>
    <CustomerDrawer />
    <AppToast />
  </div>
</template>
