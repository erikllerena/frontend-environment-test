import React from "react";
import "./Modal.css";

const Modal = ({ title, children, onClose }) => {
    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()} // evita cerrar al hacer click dentro
            >
                <div className="modal-header">
                    <h4>{title}</h4>
                    <button className="modal-close" onClick={onClose}>
                        ×
                    </button>
                </div>
                <div className="modal-body">{children}</div>
            </div>
        </div>
    );
};

export default Modal;
