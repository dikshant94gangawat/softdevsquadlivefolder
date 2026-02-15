import React from 'react';
import styles from './Hero.module.css';
import { mapClasses } from '../utils/cssMapper';
import Link from 'next/link';
import { FaRocket, FaArrowRight, FaPlay } from 'react-icons/fa';
import heroBanner from '../images/Generated_image.png.png';


const Hero = () => {
  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero bg-pattern">
      <div className="hero-background">
        <img src={heroBanner.src || heroBanner} alt="Modern tech office - SoftDevSquad" className="hero-bg-image" />
        <div className="hero-overlay"></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <FaRocket className="icon-sm" />
              <span>Welcome to SoftDevSquad</span>
            </div>
            
            <h1 className="hero-title fade-in">
              Transform Your Ideas Into{' '}
              <span className="gradient-text" data-text=" Digital Solutions"> Digital Solutions</span>
            </h1>
            
            <p className="hero-description slide-up">
              AI-powered web and mobile app development company blending intelligent automation with expert human craftsmanship to deliver custom websites, smart applications, and scalable digital solutions that drive business growth.
            </p>
            
            <div className="hero-stats slide-up">
              <div className="stat">
                <span className="stat-number">100+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
              <div className="stat">
                <span className="stat-number">5+</span>
                <span className="stat-label">Years Experience</span>
              </div>
            </div>
            
            <div className="hero-actions slide-up">
              <button 
                onClick={scrollToServices}
                className="btn btn-primary btn-lg"
              >
                Get Started
                <FaArrowRight className="icon-sm" />
              </button>
              
              <Link href="/demo" legacyBehavior>
                <a className="btn btn-outline btn-lg">
                  <FaPlay className="icon-sm" />
                  Book Demo
                </a>
              </Link>
            </div>
            
            <div className="hero-features slide-up">
              <div className="feature">
                <span className="feature-icon">📱</span>
                <span>Mobile Apps</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🌐</span>
                <span>Web Development</span>
              </div>
              <div className="feature">
                <span className="feature-icon">👥</span>
                <span>IT Recruitment</span>
              </div>
              <div className="feature">
                <span className="feature-icon">💡</span>
                <span>Tech Consultation</span>
              </div>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="hero-image-container">
              <div className="hero-image-main">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop&crop=center" 
                  alt="Professional coding and development" 
                  className="hero-main-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hero-image-fallback" style={{display: 'none'}}>
                  <FaRocket size={80} />
                </div>
              </div>
              <div className="hero-image-grid">
                <div className="grid-item grid-item-1">
                  <img 
                    src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop&crop=center" 
                    alt="AI agent development" 
                    className="grid-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <div className="grid-image-fallback" style={{display: 'none'}}>🤖</div>
                </div>
                <div className="grid-item grid-item-2">
                  <img 
                    src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop&crop=center" 
                    alt="Dating and mobile app development" 
                    className="grid-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <div className="grid-image-fallback" style={{display: 'none'}}>📱</div>
                </div>
                <div className="grid-item grid-item-3">
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop&crop=center" 
                    alt="Recruitment and team building" 
                    className="grid-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <div className="grid-image-fallback" style={{display: 'none'}}>👥</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 