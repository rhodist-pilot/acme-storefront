<script setup lang="ts">
/** One product in a grid of results, with a way to add it to the cart. */
import AppButton from "./AppButton.vue";
import PriceTag from "./PriceTag.vue";

interface Props {
  /** The product's name. */
  name: string;
  /** A photo of the product. */
  image: string;
  /** The price, in dollars. */
  price: number;
  /** The price before a discount, if there is one. */
  compareAt?: number;
  /** Whether the product can be bought right now. */
  inStock?: boolean;
}

withDefaults(defineProps<Props>(), { inStock: true });

const emit = defineEmits<{
  /** Fires when the shopper adds the product to their cart. */
  add: [];
}>();
</script>

<template>
  <article class="product-card">
    <img class="photo" :src="image" :alt="name" />
    <h3 class="name">{{ name }}</h3>
    <PriceTag :amount="price" :compare-at="compareAt" />
    <AppButton :disabled="!inStock" @click="emit('add')">
      {{ inStock ? "Add to cart" : "Sold out" }}
    </AppButton>
  </article>
</template>

<style scoped>
.product-card {
  display: grid;
  gap: 8px;
  padding: 16px;
  border: 1px solid #e3e7ec;
  border-radius: 8px;
  background: #ffffff;
}

.photo {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 4px;
}

.name {
  margin: 0;
  font-size: 16px;
}
</style>
