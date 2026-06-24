# FoodieHub TODO

- [x] Inspect current currency formatting utilities and all UI places where prices are rendered.
- [x] Implement BDT conversion in a single shared formatter (frontend/src/utils/format.js).
- [x] Ensure all menu/cart/admin price displays use the shared formatter.
- [x] Fix AdminPage price rendering to use the shared formatter (removes hardcoded `$`).
- [x] Align Bangladesh pricing display by setting the conversion rate (frontend/src/utils/format.js).
- [x] Remove any remaining hardcoded USD totals (sampleOrders) so Admin panel shows BDT.
- [ ] Run frontend/backend sanity checks (build / start) to confirm nothing broke.

