<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  amount: number;
  compareAt?: number;
}>();

const price = computed(() => `$${props.amount.toFixed(2)}`);
const was = computed(() =>
  props.compareAt === undefined ? null : `$${props.compareAt.toFixed(2)}`,
);
</script>

<template>
  <p class="price-tag">
    <span class="price">{{ price }}</span>
    <s v-if="was" class="was">{{ was }}</s>
  </p>
</template>

<style scoped>
.price-tag {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin: 0;
}

.price {
  font-size: 18px;
  font-weight: 700;
  color: #16191d;
}

.was {
  font-size: 14px;
  color: #8b95a3;
}
</style>
