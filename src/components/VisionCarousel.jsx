import React, { useState } from 'react';
import './VisionCarousel.css';
import { BiArrowBack, BiArrowFromLeft, BiLeftArrowAlt, BiRightArrowAlt } from 'react-icons/bi'; // Using basic arrows or simple text if preferred, but requested simple

function VisionCarousel() {
    const [current, setCurrent] = useState(0);

    const data = [
        {
            title: 'Vision',
            text: 'We will continue to Rise to be an agile, customer-centric, and purpose-led company, delivering best-in-class technology solutions to our stakeholders.',
            img: 'https://wyreflow.com/assets/images/about-image-03.png'
        },
        {
            title: 'Purpose',
            text: 'To empower businesses with innovative digital solutions that create lasting value and drive transformative growth in an ever-evolving technological landscape.',
            img: 'https://wyreflow.com/assets/images/about-perpose.png'
        },
        {
            title: 'Value',
            text: 'Wyreflow is built on innovation, integrity, and long-term partnerships. We’re committed to delivering sustainable, impactful solutions.',
            img: 'https://wyreflow.com/assets/images/about-vision.png'
        }
    ];

    const next = () => setCurrent((current + 1) % 3);
    const prev = () => setCurrent((current - 1 + 3) % 3);

    return (
        <section className="vision-section">
            <div className="vision-container">

                {/* Navigation Arrows at Top Right */}
                <div className="vision-top-nav">
                    <button onClick={prev}>
                        <BiLeftArrowAlt size={24} />
                    </button>
                    <button onClick={next}>
                        <BiRightArrowAlt size={24} />
                    </button>
                </div>

                <div className="vision-layout">
                    {/* Left: Titles List */}
                    <div className="vision-titles">
                        <div
                            className={current === 0 ? 'active' : ''}
                            onClick={() => setCurrent(0)}
                        >
                            Vision
                        </div>
                        <div
                            className={current === 1 ? 'active' : ''}
                            onClick={() => setCurrent(1)}
                        >
                            Purpose
                        </div>
                        <div
                            className={current === 2 ? 'active' : ''}
                            onClick={() => setCurrent(2)}
                        >
                            Value
                        </div>
                    </div>

                    {/* Center: Circular Image */}
                    <div className="vision-image" key={`img-${current}`}>
                        <img src={data[current].img} alt="Vision" />
                    </div>

                    {/* Right: Description Text */}
                    <div className="vision-text" key={`txt-${current}`}>
                        <p>{data[current].text}</p>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default VisionCarousel;
