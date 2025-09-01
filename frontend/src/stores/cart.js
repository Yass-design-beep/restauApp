import { defineStore } from "pinia";

export const useCart = defineStore("cart", {
  state: () => ({
    items: [], // { product, qty }
  }),
  getters: {
    subtotal: (state) =>
      state.items.reduce((s, it) => s + it.product.price * it.qty, 0),
  },
  actions: {
    add(product, qty = 1) {
      const idx = this.items.findIndex((it) => it.product.id === product.id);
      if (idx >= 0) this.items[idx].qty += qty;
      else this.items.push({ product, qty });
    },
    remove(index) {
      this.items.splice(index, 1);
    },
    clear() {
      this.items = [];
    },
  },
});
