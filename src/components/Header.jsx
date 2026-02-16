import React from 'react';
import './Header.css';

function Header() {
    return (
        <header className="header">
            <div className="header-container">

                <div className="logo">
                    <a href="/">
                        <img src="https://wyreflow.com/assets/images/wyreflow-logohigh.png" alt="Wyreflow" />
                    </a>
                </div>

                <nav className="nav">
                    <a href="/">Home</a>
                    <div className="dropdown">
                        <a href="#">Services</a>
                    </div>
                    <a href="/about" className="active">About Us</a>
                    <a href="/career">Career</a>
                    <div className="dropdown">
                        <a href="#">Industries</a>
                    </div>
                    <a href="/contact">Contact</a>
                </nav>

                <div className="hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

            </div>
        </header>
    );
}

export default Header;
