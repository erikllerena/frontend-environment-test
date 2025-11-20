import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import httpClient from "../../api/httpClient";

export const fetchProveedores = createAsyncThunk(
    "proveedor/fetchProveedores",
    async ({ page = 0, size = 10 }, { rejectWithValue }) => {
        try {
            const response = await httpClient.get("/proveedor", {
                params: { page, size },
            });
            return response.data; // PageResponse<ProveedorResponse>
        } catch (error) {
            return rejectWithValue(error.response?.data || "Error al cargar proveedores");
        }
    }
);

export const crearProveedor = createAsyncThunk(
    "proveedor/crearProveedor",
    async (payload, { rejectWithValue }) => {
        try {
            const response = await httpClient.post("/proveedor", payload);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || "Error al crear proveedor");
        }
    }
);

export const actualizarProveedor = createAsyncThunk(
    "proveedor/actualizar",
    async ({ id, data }, { rejectWithValue }) => {
        try {
        const response = await httpClient.put(`/proveedor/${id}`, data);
        return response.data;
        } catch (error) {
        return rejectWithValue(error.response?.data || "Error al actualizar");
        }
    }
);

export const eliminarProveedor = createAsyncThunk(
    "proveedor/eliminarProveedor",
    async (id, { rejectWithValue }) => {
        try {
            await httpClient.delete(`/proveedor/${id}`);
            return id;
        } catch (error) {
            return rejectWithValue(error.response?.data || "Error al eliminar proveedor");
        }
    }
);

const initialState = {
    items: [],
    page: 0,
    size: 10,
    totalElements: 0,
    totalPages: 0,
    loading: false,
    error: null,
};

const proveedoresSlice = createSlice({
    name: "proveedores",
    initialState,
    reducers: {
        resetError(state) {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProveedores.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProveedores.fulfilled, (state, action) => {
                const data = action.payload;
                state.loading = false;

                // Para paginación clásica: SIEMPRE reemplazar el array
                state.items = data.content;

                // Ojo con el número de página: algunos backends usan "number"
                state.page = data.number ?? data.page ?? 0;
                state.size = data.size;
                state.totalElements = data.totalElements;
                state.totalPages = data.totalPages;
            })
            .addCase(fetchProveedores.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Error al cargar proveedores";
            })
            .addCase(crearProveedor.pending, (state) => {
                state.error = null;
            })
            .addCase(crearProveedor.fulfilled, (state, action) => {
                state.items.unshift(action.payload);
            })
            .addCase(crearProveedor.rejected, (state, action) => {
                state.error = action.payload || "Error al crear proveedor";
            })
            .addCase(actualizarProveedor.fulfilled, (state, action) => {
                state.loading = false;
                const proveedorActualizado = action.payload;
                state.items = state.items.map((p) =>
                    p.id === proveedorActualizado.id ? proveedorActualizado : p
                );
            })
            .addCase(eliminarProveedor.fulfilled, (state, action) => {
                const id = action.payload;
                state.items = state.items.filter((p) => p.id !== id);
            })
            .addCase(eliminarProveedor.rejected, (state, action) => {
                state.error = action.payload || "Error al eliminar proveedor";
            });
    },
});

export const { resetError } = proveedoresSlice.actions;
export default proveedoresSlice.reducer;
