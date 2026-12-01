<script setup lang="ts">
defineProps<{
  /** How many items are in the cart. */
  count: number;
}>();
</script>

<template>
  <span class="cart-badge" :aria-label="`${count} items in cart`">
    <slot />
    <span v-if="count > 0" class="count" aria-hidden="true">{{ count }}</span>
  </span>
</template>

<style scoped>
.cart-badge {
  position: relative;
  display: inline-flex;
}

.count {
  position: absolute;
  top: -6px;
  right: -8px;
  min-width: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background-color: #b42318;
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  text-align: center;
}
</style>
