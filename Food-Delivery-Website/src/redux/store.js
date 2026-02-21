// import { configureStore } from "@reduxjs/toolkit";
// import cartSlice from "./cartSlice";
// export const store = configureStore({
//   reducer: {
//     cart: cartSlice,
//   },
// });
import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./cartSlice";
const store = configureStore({
  reducer: {
    cart: cartSlice,
  },
});
export default store;
