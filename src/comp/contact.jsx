import React from 'react'

const Contact = () => (
  <section className="contact-section" style={{ minHeight: '85vh' }}>
    <div className="contact-glass-container">
      <div className="contact-content">
        <div className="contact-header">
          <h2 className="contact-title">Let's Create Together</h2>
          <div className="contact-subtitle-line"></div>
          <p className="contact-subtitle">
            Ready to capture your special moments? We're here to bring your vision to life.
          </p>
        </div>
        
        <div className="contact-info-grid">
          <div className="contact-info-card glass-button" style={{ borderRadius: 20 }}>
            <span className="glass-filter"></span>
            <span className="glass-overlay"></span>
            <span className="glass-specular"></span>
            <span className="glass-content" style={{ padding: 10, display: 'flex', alignItems: 'center', gap: 15 }}>
            <div className="contact-info-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </div>
            <div className="contact-info-content">
              <h3>Email Us</h3>
              <p>hello@raviphotostudio.com</p>
            </div>
            </span>
          </div>
          
          <div className="contact-info-card glass-button" style={{ borderRadius: 20 }}>
            <span className="glass-filter"></span>
            <span className="glass-overlay"></span>
            <span className="glass-specular"></span>
            <span className="glass-content" style={{ padding: 10, display: 'flex', alignItems: 'center', gap: 15 }}>
            <div className="contact-info-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
            </div>
            <div className="contact-info-content">
              <h3>Call Us</h3>
              <p>+91 98765 43210</p>
            </div>
            </span>
          </div>
          
          <div className="contact-info-card glass-button" style={{ borderRadius: 20 }}>
            <span className="glass-filter"></span>
            <span className="glass-overlay"></span>
            <span className="glass-specular"></span>
            <span className="glass-content" style={{ padding: 10, display: 'flex', alignItems: 'center', gap: 15 }}>
            <div className="contact-info-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
            <div className="contact-info-content">
              <h3>Visit Us</h3>
              <p>Mumbai, Maharashtra</p>
            </div>
            </span>
          </div>
          
          <div className="contact-info-card glass-button" style={{ borderRadius: 20 }}>
            <span className="glass-filter"></span>
            <span className="glass-overlay"></span>
            <span className="glass-specular"></span>
            <span className="glass-content" style={{ padding: 10, display: 'flex', alignItems: 'center', gap: 15 }}>
            <div className="contact-info-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
                <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
              </svg>
            </div>
            <div className="contact-info-content">
              <h3>Working Hours</h3>
              <p>Mon-Sat: 9AM-7PM</p>
            </div>
            </span>
          </div>
        </div>
        
        <div className="contact-social-section">
          <h3 className="contact-social-title">Follow Our Journey</h3>
          <div className="contact-social-row">
            <a href="https://instagram.com/raviphotostudio" className="contact-social-icon instagram" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="24" height="24" rx="8" fill="url(#instagramGradient)"/>
                <path d="M12 7.5c-2.5 0-4.5 2-4.5 4.5s2 4.5 4.5 4.5 4.5-2 4.5-4.5-2-4.5-4.5-4.5zm0 7.5c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm5.9-7.9c0 .6-.5 1.1-1.1 1.1s-1.1-.5-1.1-1.1.5-1.1 1.1-1.1 1.1.5 1.1 1.1z" fill="#fff"/>
                <rect x="6" y="6" width="12" height="12" rx="3" stroke="#fff" strokeWidth="1.5" fill="none"/>
                <defs>
                  <linearGradient id="instagramGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#833ab4"/>
                    <stop offset="50%" stopColor="#fd1d1d"/>
                    <stop offset="100%" stopColor="#fcb045"/>
                  </linearGradient>
                </defs>
              </svg>
            </a>
            <a href="https://facebook.com/raviphotostudio" className="contact-social-icon facebook" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="24" height="24" rx="8" fill="#1877f2"/>
                <path d="M16.67 8.67h-1.34c-.17 0-.33.16-.33.33v1.34h1.67c.18 0 .33.15.33.33v1.67c0 .18-.15.33-.33.33h-1.67v5c0 .18-.15.33-.33.33h-2c-.18 0-.33-.15-.33-.33v-5h-1.33c-.18 0-.34-.15-.34-.33v-1.67c0-.18.16-.33.34-.33h1.33v-1.34c0-1.1.9-2 2-2h1.34c.18 0 .33.15.33.33v1.34c0 .18-.15.33-.33.33z" fill="#fff"/>
              </svg>
            </a>
            <a href="https://wa.me/919876543210" className="contact-social-icon whatsapp" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="24" height="24" rx="8" fill="#25D366"/>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.051 3.488" fill="#fff"/>
              </svg>
            </a>
          </div>
        </div>
        
        <div className="contact-cta">
          <p className="contact-cta-text">
            Ready to book your session? Let's discuss your vision and create something amazing together.
          </p>
        </div>
      </div>
    </div>
  </section>
)

export default Contact