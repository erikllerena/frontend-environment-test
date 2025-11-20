import React from "react";
import "./Header.css";

const Header = () => {
    return (
        <header className="header">
            <div className="header-left">
                <img
                    src="/assets/images/logoBlanco.png"
                    alt="Logo Gapsi"
                    className="header-logo"
                />
                <h1 className="header-title">e-Commerce Gapsi</h1>
            </div>
        </header>
    );
};

export default Header;
