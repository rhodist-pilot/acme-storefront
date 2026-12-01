<script setup lang="ts">
// Last week only: a second copy of AppButton the checkout team kept, which
// the sample's "today" has removed, so the sample report has a component to
// name as having left.
interface Props {
  variant?: "primary" | "secondary";
  disabled?: boolean;
  loading?: boolean;
}

withDefaults(defineProps<Props>(), {
  variant: "primary",
  disabled: false,
  loading: false,
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();
</script>

<template>
  <button
    type="button"
    :class="['checkout-button', variant]"
    :disabled="disabled || loading"
    @click="emit('click', $event)"
  >
    <span v-if="loading" class="spinner" />
    <slot />
  </button>
</template>

<style scoped>
.checkout-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.primary {
  background-color: #2f5fd0;
  color: #ffffff;
}

.secondary {
  background-color: #ffffff;
  border: 1px solid #d0d5dd;
  color: #16191d;
}

.checkout-button:disabled {
  opacity: 0.5;
}

.spinner {
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 800ms linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
