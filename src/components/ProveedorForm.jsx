import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { actualizarProveedor, crearProveedor, resetError } from "../features/proveedores/proveedoresSlice";

const ProveedorForm = ({ initialData, onSuccess }) => {
    const dispatch = useDispatch();
    const { error } = useSelector((state) => state.proveedores || { error: null });

    const [form, setForm] = useState({
        nombre: "",
        razonSocial: "",
        direccion: "",
    });

    useEffect(() => {
        if (initialData) {
            setForm({
                nombre: initialData.nombre,
                razonSocial: initialData.razonSocial,
                direccion: initialData.direccion,
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (error) {
            dispatch(resetError());
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (initialData) {
            // EDITAR
            const result = await dispatch(
                actualizarProveedor({ id: initialData.id, data: form })
            );

            if (!result.error) {
                window.Swal.fire({
                    icon: "success",
                    title: "Proveedor actualizado",
                    timer: 1500,
                    showConfirmButton: false,
                });
                onSuccess();
            }
            return;
        }

        // CREAR
        const result = await dispatch(crearProveedor(form));

        if (!result.error) {
            window.Swal.fire({
                icon: "success",
                title: "Proveedor agregado",
                timer: 1500,
                showConfirmButton: false,
            });
            setForm({ nombre: "", razonSocial: "", direccion: "" });
            onSuccess();
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="row mb-3">
                <div className="col-sm-3">
                    <label htmlFor="nombre" className="col-form-label">Nombre</label>
                </div>
                <div className="col-sm-9">
                    <input
                        id="nombre"
                        name="nombre"
                        placeholder="Ingrese el nombre del proveedor"
                        className="form-control"
                        value={form.nombre}
                        onChange={handleChange}
                    />
                </div>
            </div>
            <div className="row mb-3">
                <div className="col-sm-3">
                    <label htmlFor="razonSocial" className="col-form-label">Razón social</label>
                </div>
                <div className="col-sm-9">
                    <input
                        id="razonSocial"
                        name="razonSocial"
                        placeholder="Ingrese la razón social"
                        className="form-control"
                        value={form.razonSocial}
                        onChange={handleChange}
                    />
                </div>
            </div>
            <div className="row mb-3">
                <div className="col-sm-3">
                    <label htmlFor="direccion" className="col-form-label">Dirección</label>
                </div>
                <div className="col-sm-9">
                    <input
                        id="direccion"
                        name="direccion"
                        placeholder="Ingrese la dirección"
                        className="form-control"
                        value={form.direccion}
                        onChange={handleChange}
                    />
                </div>
            </div>
            <div className="row mt-3">
                <button type="submit" className="col-sm-3 m-auto btn btn-dark">Guardar</button>
            </div>
        </form>
    );
};

export default ProveedorForm;
