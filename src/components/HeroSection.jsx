import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
    return (
        <section className="hero">
            <div className="hero-background">
                <img
                    src="https://wyreflow.com/assets/images/about-homepage-final.png"
                    alt="Professional workspace"
                    className="hero-image"
                />
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-content">
                <div className="left-heading">
                    <p className="hero-label">About</p>
                    <h1 className="hero-title">Building Digital Pathways for Success</h1>
                </div>

                <div className="right-subheading">
                    <h3>At Wyreflow, we create innovative digital solutions that drive growth and transform your business for long-term success.</h3>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
