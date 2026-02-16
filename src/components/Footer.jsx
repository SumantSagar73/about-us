import React from 'react';
import './Footer.css';
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-columns">
                    {/* Industries Column */}
                    <div className="footer-col">
                        <h4>Industries</h4>
                        <ul>
                            <li><a href="#">Banking</a></li>
                            <li><a href="#">Consulting</a></li>
                            <li><a href="#">Communications and Media</a></li>
                            <li><a href="#">E-commerce</a></li>
                            <li><a href="#">Ed-Tech / Education</a></li>
                            <li><a href="#">Government & Public Services</a></li>
                            <li><a href="#">HealthCare</a></li>
                            <li><a href="#">High-Tech</a></li>
                            <li><a href="#">Recruitment</a></li>
                            <li><a href="#">Software and Platforms</a></li>
                            <li><a href="#">Transportation & Logistics</a></li>
                        </ul>
                    </div>

                    {/* Services Column */}
                    <div className="footer-col">
                        <h4>Services</h4>
                        <ul>
                            <li><a href="#">Artificial Intelligence</a></li>
                            <li><a href="#">Cloud</a></li>
                            <li><a href="#">Consulting</a></li>
                            <li><a href="#">Cybersecurity</a></li>
                            <li><a href="#">Cognitive Business Operations</a></li>
                            <li><a href="#">Data & Analytics</a></li>
                            <li><a href="#">Enterprises solution</a></li>
                            <li><a href="#">Network Solution and Services</a></li>
                        </ul>
                    </div>

                    {/* More Information Column */}
                    <div className="footer-col">
                        <h4>More Information</h4>
                        <ul>
                            <li><a href="/about">About us</a></li>
                            <li><a href="/career">Career</a></li>
                            <li><a href="/contact">Contact us</a></li>
                            <li><a href="#">Privacy Notice</a></li>
                            <li><a href="#">Terms & Condition</a></li>
                        </ul>
                    </div>
                </div>

                {/* Footer Bottom Bar */}
                <div className="footer-bottom">
                    <div className="footer-bottom-left">
                        <img
                            src="https://wyreflow.com/assets/images/wyreflow-logohigh.png"
                            alt="Wyreflow"
                            className="footer-logo-img"
                        />
                    </div>

                    <div className="footer-copyright">
                        <span>© 2024 Wyreflow. All Rights Reserved</span>
                    </div>

                    <div className="footer-social">
                        <a href="https://facebook.com/wyreflowtechnologies/" className="social-icon-btn"><FaFacebookF /></a>
                        <a href="https://instagram.com/wyreflow_technologies/" className="social-icon-btn"><FaInstagram /></a>
                        <a href="https://youtube.com/@WyreflowTechnologies" className="social-icon-btn"><FaYoutube /></a>
                        <a href="https://linkedin.com/company/wyreflow-technologies" className="social-icon-btn"><FaLinkedinIn /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
