import React from 'react';
import Link from 'next/link';
import { FaCode, FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaFacebook, FaInstagram, FaArrowUp, FaUsers } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const founders = [
    {
      name: 'Purva Sharma',
      initials: 'PS',
      image: `${process.env.PUBLIC_URL}/images/purva.jpg`
    },
    {
      name: 'Ashima Sarkar',
      initials: 'AS',
      image: `${process.env.PUBLIC_URL}/images/ashima.jpg`
    }
  ];

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  const services = [
    'Mobile App Development',
    'Web Development',
    'IT Recruitment',
    'IT Consultation',
    'Tech Support',
    'Digital Services'
  ];

  const socialLinks = [
    {
      icon: <FaLinkedin />,
      name: 'LinkedIn',
      url: 'https://linkedin.com/company/softdevsquad'
    },
    {
      icon: <FaFacebook />,
      name: 'Facebook',
      url: 'https://facebook.com/softdevsquad'
    },
    {
      icon: <FaInstagram />,
      name: 'Instagram',
      url: 'https://instagram.com/softdevsquad'
    }
  ];

  return (
    <footer className="footer page-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" legacyBehavior>
              <a className="footer-logo">
                <FaCode className="logo-icon" />
                <span className="logo-text">SoftDevSquad</span>
              </a>
            </Link>
            <div className="footer-description">
              <p>Transforming ideas into powerful digital solutions. We're your trusted partner for a full spectrum of IT services, including:</p>
              <ul className="footer-services-list">
                <li>App and Web Development</li>
                <li>IT Recruitment</li>
                <li>Consultation & Tech Support</li>
              </ul>
            </div>
            <div className="footer-contact">
              <div className="contact-item">
                <FaEnvelope className="contact-icon" />
                <a href="mailto:softdevsquad@gmail.com">softdevsquad@gmail.com</a>
              </div>
              <div className="contact-item">
                <FaPhone className="contact-icon" />
                <a href="tel:+917760554526">+91 77605 54526</a>
              </div>
              <div className="contact-item founders-item">
                <FaUsers className="contact-icon" />
                <div className="founders-info">
                  <span className="founders-label">Founders:</span>
                  <div className="founders-avatars">
                    {founders.map((founder, index) => (
                      <div key={index} className="founder-card">
                        <div className="founder-avatar">
                          {founder.image ? (
                            <>
                              <img 
                                src={founder.image} 
                                alt={founder.name}
                                className="founder-avatar-image"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                  const initialsSpan = e.target.parentNode.querySelector('.founder-initials');
                                  if (initialsSpan) {
                                    initialsSpan.style.display = 'flex';
                                  }
                                }}
                              />
                              <span 
                                className="founder-initials" 
                                style={{ display: 'none' }}
                              >
                                {founder.initials}
                              </span>
                            </>
                          ) : (
                            <span className="founder-initials">{founder.initials}</span>
                          )}
                        </div>
                        <span className="founder-name">{founder.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <span>India</span>
              </div>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-section">
              <h3 className="section-title">Quick Links</h3>
              <ul className="footer-list">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link href={link.path} legacyBehavior>
                      <a className="footer-link">{link.label}</a>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/demo" legacyBehavior><a className="footer-link">Book Demo</a></Link>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h3 className="section-title">Our Services</h3>
              <ul className="footer-list">
                {services.map((service, index) => (
                  <li key={index}>
                    <span className="footer-link">{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-section">
              <h3 className="section-title">Company</h3>
              <ul className="footer-list">
                <li><Link href="/about" legacyBehavior><a className="footer-link">About Us</a></Link></li>
                                              <li><a href="#" className="footer-link" onClick={(e) => e.preventDefault()}>Careers</a></li>
                  <li><a href="#" className="footer-link" onClick={(e) => e.preventDefault()}>Blog</a></li>
                  <li><a href="#" className="footer-link" onClick={(e) => e.preventDefault()}>Case Studies</a></li>
                  <li><Link href="/privacy" legacyBehavior><a className="footer-link">Privacy Policy</a></Link></li>
                  <li><Link href="/terms" legacyBehavior><a className="footer-link">Terms of Service</a></Link></li>
              </ul>
            </div>

            <div className="footer-section">
              <h3 className="section-title">Get Started</h3>
              <p className="section-description">
                Ready to start your project? Let's discuss how we can help you achieve your goals.
              </p>
              <div className="footer-cta">
                <Link href="/contact" legacyBehavior><a className="btn btn-primary">Start Your Project</a></Link>
                <Link href="/demo" legacyBehavior><a className="btn btn-outline">Book Demo</a></Link>
              </div>
              <div className="footer-social">
                <h4>Follow Us</h4>
                <div className="social-links">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="footer-copyright">
              <p>&copy; {currentYear} SoftDevSquad. All rights reserved.</p>
            </div>
            
            <div className="footer-bottom-links">
                        <Link href="/privacy" legacyBehavior><a className="footer-bottom-link">Privacy</a></Link>
          <Link href="/terms" legacyBehavior><a className="footer-bottom-link">Terms</a></Link>
          <a href="#" className="footer-bottom-link" onClick={(e) => e.preventDefault()}>Cookies</a>
            </div>
            
            <button onClick={scrollToTop} className="scroll-to-top" aria-label="Scroll to top">
              <FaArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 