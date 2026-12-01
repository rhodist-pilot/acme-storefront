<script setup lang="ts">
import { ref } from "vue";

const props = defineProps<{
  /** The promotion, as HTML from the content system. */
  message: string;
  dismissible?: boolean;
}>();

const visible = ref(true);
</script>

<template>
  <div v-if="visible" class="promo-banner">
    <p class="message" v-html="props.message" />
    <button v-if="dismissible" class="close" @click="visible = false">×</button>
  </div>
</template>

<style scoped>
.promo-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  background: linear-gradient(90deg, #ff6b35, #f7931e);
  color: #ffffff;
  animation: slide-down 300ms ease-out;
}

.message {
  margin: 0;
  font-size: 15px;
}

.close {
  border: none;
  background: none;
  color: #ffffff;
  font-size: 20px;
  cursor: pointer;
}

@keyframes slide-down {
  from {
    transform: translateY(-100%);
  }
}
</style>
