import React, { useState } from 'react';
import './GlanceSection.css';

function GlanceSection() {
    const [tab, setTab] = useState(0);

    const data = [
        {
            title: 'Our Commitment',
            head: 'Fostering Lasting Connections',
            text: 'We prioritize a long-term perspective, cultivating lasting relationships that drive mutual growth and foster sustainable outcomes.',
            img: 'https://wyreflow.com/assets/images/about-image2.png'
        },
        {
            title: 'Our Context',
            head: 'Shaping Future-Focused Relationships',
            text: 'We prioritize enduring partnerships that drive innovation, growth, and long-term success for all involved.',
            img: 'https://wyreflow.com/assets/images/about-image3.png'
        },
        {
            title: 'Our Beliefs',
            head: 'Committed to the Impact We Have on Every Life',
            text: 'Our guiding beliefs in integrity, excellence, and innovation drive our commitment to achieving impactful results and building lasting trust.',
            img: 'https://wyreflow.com/assets/images/about-image4.png'
        },
        {
            title: 'Our Roadmap',
            head: 'Build and Share Knowledge Pathways',
            text: 'Develop comprehensive knowledge pathways and facilitate their dissemination, ensuring seamless access to critical insights and expertise across your organization.',
            img: 'https://wyreflow.com/assets/images/about-image5.png'
        }
    ];

    const next = () => setTab((tab + 1) % data.length);
    const prev = () => setTab((tab - 1 + data.length) % data.length);

    return (
        <section className="glance-section">
            <div className="glance-container">

                <div className="glance-top">
                    <div className="glance-tabs">
                        {data.map((item, index) => (
                            <button
                                key={index}
                                className={tab === index ? 'active' : ''}
                                onClick={() => setTab(index)}
                            >
                                {item.title}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="glance-content" key={tab}>
                    <div className="glance-text">
                        <h2>{data[tab].head}</h2>
                        <p>{data[tab].text}</p>
                    </div>
                    <div className="glance-image">
                        <img src={data[tab].img} alt="Glance" />
                    </div>
                </div>

                {/* Bottom Navigation */}
                <div className="glance-bottom">
                    <div className="glance-counter">
                        <span className="current-num">0{tab + 1}</span>
                        <span className="line"></span>
                        <span className="total-num">0{data.length}</span>
                    </div>

                    <div className="glance-arrows">
                        <button onClick={prev} aria-label="Previous">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>
                        <button onClick={next} aria-label="Next">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default GlanceSection;
