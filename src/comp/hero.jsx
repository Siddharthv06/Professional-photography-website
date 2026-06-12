import React, { useState, useEffect } from 'react'

const Hero = () => {
    const [displayDescription, setDisplayDescription] = useState('');
    const [descriptionIndex, setDescriptionIndex] = useState(0);
    const [showCursor, setShowCursor] = useState(true);
    
    const fullDescription = "Professional photography services that transform your precious moments into timeless memories. From weddings to portraits";
    
    // Typing effect for description only
    useEffect(() => {
        if (descriptionIndex < fullDescription.length) {
            const timeout = setTimeout(() => {
                setDisplayDescription(prev => prev + fullDescription[descriptionIndex]);
                setDescriptionIndex(prev => prev + 1);
            }, 50);
            return () => clearTimeout(timeout);
        }
    }, [descriptionIndex, fullDescription]);
    
    // Cursor blinking effect
    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 500);
        return () => clearInterval(cursorInterval);
    }, []);

    // Stats will be rendered as plain text values below

    return (
        <>
            {/* Add CSS animation styles */}
            <style>{`
                @keyframes blink {
                    0%, 50% { opacity: 1; }
                    51%, 100% { opacity: 0; }
                }
                .typing-cursor {
                    animation: blink 1s infinite;
                }
            `}</style>
            {/* CountUp Component styles are inline in component */}
            
            <div className="hero-container" style={{
                position: 'relative',
                width: '100%',
                height: '100vh',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                overflow: 'hidden',
                padding: '0 1.5rem 8vh',
                boxSizing: 'border-box'
            }}>
                {/* Video Background */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: 1,
                    overflow: 'hidden'
                }}>
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        disablePictureInPicture
                        preload="auto"
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            width: '100%',
                            height: '100%',
                            transform: 'translate(-50%, -50%)',
                            objectFit: 'cover',
                            opacity: 1,
                            willChange: 'transform',
                            transformStyle: 'preserve-3d',
                            backfaceVisibility: 'hidden',
                            transformOrigin: 'center center',
                            transformBox: 'fill-box',
                            imageRendering: 'crisp-edges',
                            WebkitTransformStyle: 'preserve-3d',
                            WebkitBackfaceVisibility: 'hidden'
                        }}
                        src="/videos/background.mp4"
                    >
                        Your browser does not support the video tag.
                    </video>
                    {/* Dark overlay for readability */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        
                        zIndex: 2
                    }} />
                    {/* Subtle radial vignette to focus center */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 2,
                        background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)'
                    }} />
                </div>

                {/* Foreground Content */}
                <div style={{
                    position: 'relative',
                    zIndex: 3,
                    width: '100%',
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '0 20px'
                }}>
                    <div className="hero-content" style={{
                        display: 'flex',
                        gap: '32px',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexWrap: 'wrap'
                    }}>
                        {/* Left: Headline and CTAs */}
                        <div style={{
                            flex: '1 1 420px',
                            minWidth: '280px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                            marginBottom: '2rem'
                        }}>
                            <h1 className="hero-heading" style={{ 
                                fontSize: 'clamp(2.4rem, 6vw, 4.6rem)', 
                                marginBottom: '0.5rem', 
                                fontWeight: 800, 
                                fontFamily: 'Dancing Script',
                                color: '#ffffff',
                                letterSpacing: '-0.8px',
                                lineHeight: 1.1,
                                textShadow: '0 2px 18px rgba(0,0,0,0.45)'
                            }}>
                                Ravi Photo Studio.
                            </h1>
                            <div style={{
                                color: 'rgb(255, 255, 255)',
                                fontFamily: 'var(--font-body)',
                                fontSize: '0.85rem',
                                letterSpacing: '0.3em',
                                textTransform: 'uppercase',
                                marginBottom: '1.8rem',
                                fontWeight: 300,
                                textShadow: '0 1px 2px rgba(0,0,0,0.2)'
                            }}>
                                Fine Art Photography
                            </div>
                            <p className="hero-subheading" style={{ 
                                fontSize: '1.1rem', 
                                fontFamily: 'var(--font-body)',
                                opacity: 0.92, 
                                lineHeight: 1.85, 
                                color: 'rgba(255, 255, 255, 0.95)',
                                fontWeight: 350,
                                margin: '0 auto 2rem',
                                minHeight: '3.6em',
                                textAlign: 'center',
                                maxWidth: '740px',
                                letterSpacing: '0.02em',
                                
                                position: 'relative',
                                zIndex: 1
                            }}>
                                {displayDescription}
                                {descriptionIndex < fullDescription.length && showCursor && (
                                    <span className="typing-cursor">|</span>
                                )}
                            </p>
                            
                          
                        </div>

                        
                    </div>
                </div>

                {/* Scroll cue */}
                <div style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: '16px',
                    transform: 'translateX(-50%)',
                    color: '#fff',
                    opacity: 0.7,
                    fontSize: '0.9rem'
                }}>
                    <span style={{ borderBottom: '1px solid rgba(255,255,255,0.6)', paddingBottom: 2 }}>Scroll</span>
                </div>

                {/* Galaxy Background - Fixed Position */}

            </div>
        </>
    )
}

export default Hero