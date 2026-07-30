import { reactive } from 'vue';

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

export function useToast() {
  return { toast, showToast };
}
