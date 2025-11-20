// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import proveedoresReducer from "../features/proveedores/proveedoresSlice";

export const store = configureStore({
    reducer: {
        // 👈 ESTA KEY es la que luego usas en state.proveedores
        proveedores: proveedoresReducer,
    },
});

