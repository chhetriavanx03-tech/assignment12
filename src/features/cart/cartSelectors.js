import { createSelector } from "@reduxjs/toolkit";

export const selectCartItems = (state) => state.cart.items;

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
);

export const selectCartDiscount = createSelector(
  [selectCartSubtotal],
  (subtotal) => (subtotal >= 100 ? subtotal * 0.10 : 0)
);

export const selectCartTax = createSelector(
  [selectCartSubtotal, selectCartDiscount],
  (subtotal, discount) => (subtotal - discount) * 0.05
);

export const selectCartTotal = createSelector(
  [selectCartSubtotal, selectCartDiscount, selectCartTax],
  (subtotal, discount, tax) => subtotal - discount + tax
);

export const selectCartItemCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce((total, item) => total + item.quantity, 0)
);

