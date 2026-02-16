import React from 'react';
import './CTASection.css';

function CTASection() {
    return (
        <section className="cta">
            <img
                src="https://wyreflow.com/assets/images/about-final.png"
                alt="CTA Background"
                className="cta-bg"
            />
            <div className="cta-overlay"></div>
            <div className="cta-container">
                <div className="cta-content">
                    <h2>Where Technology<br />Meets Vision</h2>
                    <p>
                        Combining technology and vision to drive<br />
                        innovation and growth.
                    </p>
                    <button className="cta-btn">
                        JOIN US <span className="arrow">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
}

export default CTASection;
