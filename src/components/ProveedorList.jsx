import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchProveedores,
    eliminarProveedor,
} from "../features/proveedores/proveedoresSlice";

const ProveedorList = ({ onEdit }) => {
    const dispatch = useDispatch();

    const {
        items = [],
        page = 0,
        size = 10,
        totalPages = 0,
        loading = false,
    } = useSelector((state) => state.proveedores || {});

    useEffect(() => {
        // primera carga
        dispatch(fetchProveedores({ page: 0, size: 10 }));
    }, [dispatch]);

    const handleDelete = (id) => {
        window.Swal.fire({
            title: "¿Eliminar proveedor?",
            text: "Esta acción no se puede deshacer.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
        }).then((result) => {
            if (result.isConfirmed) {
                dispatch(eliminarProveedor(id));
                window.Swal.fire({
                    title: "Eliminado",
                    text: "El proveedor fue eliminado correctamente.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    const handlePageChange = (newPage) => {
        if (newPage < 0 || newPage >= totalPages) return;
        dispatch(fetchProveedores({ page: newPage, size }));
    };

    return (
        <>
            <div className="table-responsive">
                <table className="table table-bordered table-hover align-middle">
                    <thead>
                        <tr>
                            <th scope="col">Nombre</th>
                            <th scope="col">Razón social</th>
                            <th scope="col">Dirección</th>
                            <th scope="col" className="text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="table-group-divider">
                        {items.map((proveedor) => (
                            <tr key={proveedor.id}>
                                <td>{proveedor.nombre}</td>
                                <td>{proveedor.razonSocial}</td>
                                <td>{proveedor.direccion}</td>
                                <td className="text-center">
                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => onEdit(proveedor)}
                                    >
                                        <i className="fa-solid fa-pen-to-square"></i>
                                    </button>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(proveedor.id)}
                                    >
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {items.length === 0 && !loading && (
                            <tr>
                                <td colSpan="4" className="text-center py-3">
                                    No hay proveedores.
                                </td>
                            </tr>
                        )}

                        {loading && (
                            <tr>
                                <td colSpan="4" className="text-center py-2">
                                    Cargando...
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Paginación Bootstrap */}
            {totalPages > 1 && (
                <nav aria-label="Paginación de proveedores">
                    <ul className="pagination justify-content-center">
                        <li className={`page-item ${page === 0 ? "disabled" : ""}`}>
                            <button
                                className="page-link"
                                onClick={() => handlePageChange(page - 1)}
                            >
                                Anterior
                            </button>
                        </li>

                        {Array.from({ length: totalPages }).map((_, index) => (
                            <li
                                key={index}
                                className={`page-item ${page === index ? "active" : ""}`}
                            >
                                <button
                                    className="page-link"
                                    onClick={() => handlePageChange(index)}
                                >
                                    {index + 1}
                                </button>
                            </li>
                        ))}

                        <li className={`page-item ${page + 1 >= totalPages ? "disabled" : ""}`}>
                            <button
                                className="page-link"
                                onClick={() => handlePageChange(page + 1)}
                            >
                                Siguiente
                            </button>
                        </li>
                    </ul>
                </nav>
            )}
        </>
    );
};

export default ProveedorList;
