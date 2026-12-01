import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import ProductCard from "./ProductCard.vue";

describe("ProductCard", () => {
  it("shows the product's name and price", () => {
    const card = mount(ProductCard, { props: { name: "Mug", image: "/mug.jpg", price: 12 } });
    expect(card.text()).toContain("Mug");
    expect(card.text()).toContain("$12.00");
  });

  it("adds the product to the cart", async () => {
    const card = mount(ProductCard, { props: { name: "Mug", image: "/mug.jpg", price: 12 } });
    await card.find("button").trigger("click");
    expect(card.emitted("add")).toHaveLength(1);
  });

  it("cannot be added when sold out", () => {
    const card = mount(ProductCard, {
      props: { name: "Mug", image: "/mug.jpg", price: 12, inStock: false },
    });
    expect(card.find("button").attributes("disabled")).toBeDefined();
  });
});
