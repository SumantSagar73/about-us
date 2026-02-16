import React, { useState } from 'react';
import './FAQSection.css';
import { FaArrowDown } from 'react-icons/fa';

const faqs = [
    {
        question: 'What does Wyreflow do?',
        answer: 'Wyreflow offers a range of services including application services, ITES, mobility, cloud, big data, machine learning, and AI.'
    },
    {
        question: 'What is the future for Wyreflow?',
        answer: 'Wyreflow is constantly innovating and expanding its services to meet the needs of both US clients and government projects.'
    },
    {
        question: 'How can Wyreflow help my business grow?',
        answer: 'By leveraging cutting-edge technology, Wyreflow can provide tailored solutions that help businesses scale and succeed in their respective industries.'
    },
    {
        question: 'What industries does Wyreflow serve?',
        answer: 'Wyreflow serves various industries including healthcare, finance, manufacturing, and more.'
    }
];

function FAQSection() {
    const [open, setOpen] = useState(null);

    const toggle = (index) => {
        setOpen(open === index ? null : index);
    };

    return (
        <section className="faq">
            <div className="faq-container">
                <h2>Frequently Asked Questions</h2>
                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <div key={index} className="faq-item">
                            <button
                                className="faq-question"
                                onClick={() => toggle(index)}
                            >
                                <span>{faq.question}</span>
                                <span className={`icon ${open === index ? 'rotate' : ''}`}>
                                    <FaArrowDown />
                                </span>
                            </button>
                            {open === index && (
                                <div className="faq-answer">
                                    <p>{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FAQSection;
