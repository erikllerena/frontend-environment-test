import React, { useState } from "react";
import ProveedorList from "../components/ProveedorList";
import ProveedorForm from "../components/ProveedorForm";
import Modal from "../components/Modal";
import "./ProveedoresPage.css";

const ProveedoresPage = () => {
    const [showModal, setShowModal] = useState(false);
    const [proveedorEdicion, setProveedorEdicion] = useState(null);

    const handleOpenModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);

    const handleVolver = () => {
        window.history.back();
    }

    const handleEdit = (proveedor) => {
        setProveedorEdicion(proveedor); // enviamos datos al form
        setShowModal(true);
    };

    const handleAdd = () => {
        setProveedorEdicion(null); // modo crear
        setShowModal(true);
    };

    return (
        <div className="container my-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h4 mb-0">Proveedores</h2>

                <button className="btn btn-primary" onClick={handleAdd}>
                    <i className="fa-solid fa-plus me-1"></i>
                    Agregar proveedor
                </button>
            </div>

            <ProveedorList onEdit={handleEdit} />

            {showModal && (
                <Modal
                    title={proveedorEdicion ? "Editar proveedor" : "Agregar proveedor"}
                    onClose={() => setShowModal(false)}
                >
                    <ProveedorForm
                        initialData={proveedorEdicion}
                        onSuccess={() => setShowModal(false)}
                    />
                </Modal>
            )}
        </div>
    );
};

export default ProveedoresPage;
