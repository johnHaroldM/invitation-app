import React, { useState, useRef } from 'react';

export default function ValentinesInvitation() {
  // Change 'envelope' to 'success' to preview the letter carousel directly
  // Options: 'envelope', 'invitation', 'success', 'rejected'
  const [stage, setStage] = useState('envelope');
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [yesBtnScale, setYesBtnScale] = useState(1);
  const [noAttempts, setNoAttempts] = useState(0);
  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
  const noButtonRef = useRef(null);
  const cardRef = useRef(null);

  // Placeholder for letters - you can add your actual letter content here
  const letters = [
    {
      title: "Chapter 1:",
      content: "Happy Valentine's Day and 7th Monthsary! I just want to say how much you mean to me. From our first date to all the adventures we've had, every moment with you has been a treasure. I can't wait to make more memories together. You truly are the love of my life.",
      image: "img/cute.jpg" 
    },
    {
      title: "Chapter 2", 
      content: "I've been thinking about how much you've changed my life for the better. You've brought so much joy and laughter into my world. I'm grateful for every moment we've shared and excited for all the moments to come.",
      image: "img/justblue.jpg" 
    },
    {
      title: "Chapter 3",
      content: "Even though you always ragebating me, I still love you so much and I hope we can continue to grow together and support each other through everything. You are my best friend, and I can't imagine my life without you.",
      image: "img/watt.jpg" 
    },
    {
      title: "Chapter 4",  
      content: "You always ask for lablab and I will give you all the lablab you want! I hope this Valentine's Day is just the beginning of a long and happy journey together. I love you more than words can express, and I'm so lucky to have you in my life.",
      image: "img/pretty-eyes.jpg"
    },
    {
      title: "Chapter 5",
      content: "I'm so grateful for you and all the love we share. You make my life brighter and more meaningful every single day. I can't wait to see what the future holds for us.",
      image: "img/so-hot.jpg"
    }
  ];

  const nextLetter = () => {
    setCurrentLetterIndex((prev) => (prev + 1) % letters.length);
  };

  const prevLetter = () => {
    setCurrentLetterIndex((prev) => (prev - 1 + letters.length) % letters.length);
  };

  const openEnvelope = () => {
    setStage('invitation');
  };

  const handleNoButtonMove = (e) => {
    if (noButtonRef.current && stage === 'invitation') {
      // If they've tried too many times, let them click it
      if (noAttempts >= 5) {
        return;
      }
      
      e.preventDefault();
      
      // Button dimensions
      const buttonWidth = 110;
      const buttonHeight = 55;
      
      // Get card boundaries
      if (cardRef.current) {
        const cardRect = cardRef.current.getBoundingClientRect();
        
        // Define safe area within the card with generous padding
        const padding = 20;
        const minX = cardRect.left + padding;
        const maxX = cardRect.right - buttonWidth - padding;
        const minY = cardRect.top + padding + 120; // Extra padding from top for title
        const maxY = cardRect.bottom - buttonHeight - padding - 80; // Extra padding from bottom
        
        // Ensure we have valid bounds
        if (maxX > minX && maxY > minY) {
          const newX = minX + Math.random() * (maxX - minX);
          const newY = minY + Math.random() * (maxY - minY);
          setNoButtonPos({ x: newX, y: newY });
        }
      }
      
      setYesBtnScale(prev => Math.min(prev + 0.3, 2.5));
      setNoAttempts(prev => prev + 1);
    }
  };

  const handleNoClick = () => {
    if (noAttempts >= 5) {
      setStage('rejected');
    }
  };

  const handleTryAgain = () => {
    setStage('invitation');
    setNoButtonPos({ x: 0, y: 0 });
    setYesBtnScale(1);
    setNoAttempts(0);
  };

  const handleYesClick = () => {
    setStage('success');
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      backgroundColor: '#f5b5b5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'Caveat, cursive'
    }}>
      {/* Envelope Stage */}
      {stage === 'envelope' && (
        <div 
          style={{
            textAlign: 'center',
            cursor: 'pointer',
            animation: 'wiggle 2s ease-in-out infinite'
          }}
          onClick={openEnvelope}
        >
          {/* Better Hourglass SVG */}
          <svg width="200" height="250" viewBox="0 0 280 350" style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))', margin: '0 auto' }}>
            {/* Shadow */}
            <ellipse cx="140" cy="320" rx="80" ry="15" fill="rgba(0,0,0,0.1)" />
            
            {/* Wood frame bottom */}
            <rect x="75" y="275" width="130" height="15" fill="#8b4513" stroke="#333" strokeWidth="3" rx="3" />
            
            {/* Bottom glass bulb */}
            <path
              d="M 95 275 Q 95 260 110 245 L 170 245 Q 185 260 185 275 L 185 185 L 95 185 Z"
              fill="#e8f4f8"
              stroke="#333"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            
            {/* Top glass bulb */}
            <path
              d="M 95 185 L 185 185 L 185 95 Q 185 80 170 65 L 110 65 Q 95 80 95 95 Z"
              fill="#f5f9fa"
              stroke="#333"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            
            {/* Wood frame top */}
            <rect x="75" y="60" width="130" height="15" fill="#8b4513" stroke="#333" strokeWidth="3" rx="3" />
            
            {/* Red sand in bottom */}
            <ellipse cx="140" cy="265" rx="35" ry="8" fill="#e74c3c" opacity="0.9" />
            <path
              d="M 115 258 Q 130 265 140 266 Q 150 265 165 258 L 165 265 Q 150 268 140 268 Q 130 268 115 265 Z"
              fill="#c0392b"
            />
            
            {/* Falling sand particles */}
            <circle cx="140" cy="185" r="2" fill="#e74c3c" opacity="0.6" />
            <circle cx="138" cy="200" r="1.5" fill="#e74c3c" opacity="0.5" />
            <circle cx="142" cy="210" r="1.5" fill="#e74c3c" opacity="0.5" />
            
            {/* Heart in top chamber */}
            <path
              d="M 140 120 C 140 120 125 105 115 105 C 105 105 100 110 100 120 C 100 130 105 140 140 160 C 175 140 180 130 180 120 C 180 110 175 105 165 105 C 155 105 140 120 140 120 Z"
              fill="#e74c3c"
              stroke="#333"
              strokeWidth="2.5"
            />
            
            {/* Glass highlights */}
            <path d="M 100 100 Q 105 95 110 100" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
            <path d="M 100 250 Q 105 245 110 250" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
            
            {/* Connecting neck */}
            <path d="M 135 185 L 145 185" stroke="#333" strokeWidth="3" />
          </svg>
          
          <div style={{ marginTop: '1.5rem', animation: 'bounce 1s ease-in-out infinite' }}>
            <div style={{ display: 'inline-block', position: 'relative' }}>
              <svg width="150" height="50" viewBox="0 0 180 60">
                <path
                  d="M 10 10 L 15 15 L 165 15 L 170 10 L 170 40 L 165 45 L 95 45 L 88 52 L 85 45 L 15 45 L 10 40 Z"
                  fill="#fff"
                  stroke="#333"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text 
                  x="90" 
                  y="32" 
                  fontSize="16" 
                  textAnchor="middle" 
                  fontFamily="Caveat, cursive" 
                  fontWeight="600" 
                  fill="#333"
                >
                  Click me!
                </text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Invitation Stage */}
      {stage === 'invitation' && (
        <div style={{ animation: 'fadeInBounce 0.6s ease-out' }}>
          {/* Notebook Paper */}
          <div 
            ref={cardRef}
            style={{
              position: 'relative',
              width: '90vw',
              maxWidth: '450px',
              minHeight: '520px',
              backgroundColor: 'white',
              boxShadow: '6px 6px 0 rgba(0,0,0,0.1)',
              borderLeft: '3px solid #e74c3c',
              border: '3px solid #333',
              borderRadius: '8px',
              padding: '1.75rem',
              transform: 'rotate(-1deg)'
            }}
          >
            {/* Hole punches */}
            <div style={{ position: 'absolute', left: '10px', top: '60px', width: '12px', height: '12px', borderRadius: '50%', border: '2px solid #333', backgroundColor: 'white', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)' }} />
            <div style={{ position: 'absolute', left: '10px', top: '160px', width: '12px', height: '12px', borderRadius: '50%', border: '2px solid #333', backgroundColor: 'white', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)' }} />
            <div style={{ position: 'absolute', left: '10px', top: '260px', width: '12px', height: '12px', borderRadius: '50%', border: '2px solid #333', backgroundColor: 'white', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)' }} />
            
            {/* Content */}
            <div style={{ marginLeft: '1rem' }}>
              {/* Doodle frame */}
              <div style={{ border: '2px dashed #333', borderRadius: '6px', padding: '0.5rem', marginBottom: '1rem', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-6px', left: '-6px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff69b4', border: '2px solid #333' }} />
                <div style={{ position: 'absolute', top: '-6px', right: '-6px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffc0cb', border: '2px solid #333' }} />
                <div style={{ position: 'absolute', bottom: '-6px', left: '-6px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffc0cb', border: '2px solid #333' }} />
                <div style={{ position: 'absolute', bottom: '-6px', right: '-6px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff69b4', border: '2px solid #333' }} />
                
                <h1 style={{
                  fontSize: '2rem',
                  fontFamily: 'Permanent Marker, cursive',
                  textAlign: 'center',
                  color: '#333',
                  textShadow: '2px 2px 0px #ffc0cb',
                  letterSpacing: '0.05em'
                }}>
                  YOU'RE INVITED!
                </h1>
              </div>

              {/* Arrow */}
              <svg width="50" height="30" style={{ margin: '0 auto 0.75rem', display: 'block' }}>
                <path d="M 25 5 L 27 20 L 25 22 L 23 20 Z" fill="#333" stroke="#333" strokeWidth="2" />
                <path d="M 25 22 L 18 16 M 25 22 L 32 16" stroke="#333" strokeWidth="2" strokeLinecap="round" />
              </svg>

              {/* Image Placeholder */}
              <div style={{
                width: '110px',
                height: '110px',
                margin: '0 auto 0.75rem',
                border: '2px dashed #ffc0cb',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#fff5f7',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <img src="img/like.jpg" alt="Cute" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              {/* Message */}
              <p style={{ fontSize: '1.1rem', textAlign: 'center', marginBottom: '1rem', fontFamily: 'Caveat, cursive' }}>
                To <span style={{ textDecoration: 'underline wavy', textDecorationColor: '#ff69b4', fontWeight: 'bold' }}>OUR</span> 7th Monthsary and Happy Valentine's Day ever!
              </p>

              {/* Date box */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <div style={{
                  border: '2.5px solid #333',
                  backgroundColor: 'white',
                  borderRadius: '6px',
                  padding: '0.75rem 1rem',
                  boxShadow: '3px 3px 0 rgba(0,0,0,0.2)',
                  transform: 'rotate(-1deg)'
                }}>
                  <div style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#6b7280', marginBottom: '0.15rem' }}>DATE:</div>
                  <div style={{ fontSize: '1.4rem', fontFamily: 'Caveat, cursive', fontWeight: 'bold', color: '#ff69b4' }}>FEB 14, 2026</div>
                </div>
              </div>

              {/* Question */}
              <p style={{
                fontSize: '1.5rem',
                textAlign: 'center',
                fontFamily: 'Caveat, cursive',
                fontWeight: 'bold',
                color: '#333',
                marginBottom: '1rem'
              }}>
                Will you be my Valentine?
              </p>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', alignItems: 'center', marginBottom: '1rem', minHeight: '65px', position: 'relative' }}>
                {/* YES Button */}
                <button
                  onClick={handleYesClick}
                  style={{
                    position: 'relative',
                    transform: `scale(${yesBtnScale}) rotate(${-2 + Math.random() * 4}deg)`,
                    transition: 'transform 0.3s ease',
                    cursor: 'pointer',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    zIndex: 1
                  }}
                >
                  <div style={{ width: '110px', height: '55px', position: 'relative' }}>
                    <svg width="100%" height="100%" viewBox="0 0 140 65" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
                      <path
                        d="M 6 6 L 10 10 L 130 10 L 134 6 L 134 55 L 130 59 L 10 59 L 6 55 Z"
                        fill="#4ade80"
                        stroke="#333"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.1rem',
                      fontFamily: 'Caveat, cursive',
                      fontWeight: 'bold',
                      color: '#333',
                      pointerEvents: 'none'
                    }}>
                      YES! ♥
                    </span>
                  </div>
                </button>

                {/* NO Button */}
                <button
                  ref={noButtonRef}
                  onMouseEnter={handleNoButtonMove}
                  onTouchStart={handleNoButtonMove}
                  onClick={handleNoClick}
                  style={{
                    position: noButtonPos.x !== 0 ? 'fixed' : 'relative',
                    left: noButtonPos.x !== 0 ? `${noButtonPos.x}px` : 'auto',
                    top: noButtonPos.y !== 0 ? `${noButtonPos.y}px` : 'auto',
                    transform: `rotate(${-3 + Math.random() * 6}deg)`,
                    opacity: Math.max(0.3, 1 - noAttempts * 0.15),
                    transition: 'all 0.3s ease',
                    cursor: noAttempts >= 5 ? 'pointer' : 'default',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    zIndex: noButtonPos.x !== 0 ? 10 : 1
                  }}
                >
                  <div style={{ width: '110px', height: '55px', position: 'relative' }}>
                    <svg width="100%" height="100%" viewBox="0 0 140 65" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
                      <path
                        d="M 6 6 L 10 10 L 130 10 L 134 6 L 134 55 L 130 59 L 10 59 L 6 55 Z"
                        fill="#f3f4f6"
                        stroke="#333"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.1rem',
                      fontFamily: 'Caveat, cursive',
                      fontWeight: 'bold',
                      color: '#333',
                      pointerEvents: 'none'
                    }}>
                      {noAttempts >= 5 ? 'Fine...' : 'No...'}
                    </span>
                  </div>
                </button>
              </div>

              {/* Scribbled notes */}
              {noAttempts > 0 && (
                <div style={{ position: 'relative', margin: '0 auto', width: '220px', height: '42px', animation: 'fadeInBounce 0.6s ease-out' }}>
                  <svg width="100%" height="100%" viewBox="0 0 256 48" style={{ position: 'absolute', inset: 0 }}>
                    <path
                      d="M 12 8 L 244 8 L 248 12 L 248 36 L 244 40 L 28 40 L 24 36 L 24 18 L 12 22 Z"
                      fill="#fef3c7"
                      stroke="#333"
                      strokeWidth="2"
                      strokeDasharray="3,2"
                    />
                  </svg>
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    fontFamily: 'Caveat, cursive',
                    fontWeight: '600',
                    color: '#333'
                  }}>
                    {noAttempts === 1 && "Hey! That button moved! 😄"}
                    {noAttempts === 2 && "Come on, you know you want to!"}
                    {noAttempts === 3 && "Just say yes already! 💕"}
                    {noAttempts === 4 && "The YES button is getting bigger!"}
                    {noAttempts >= 5 && "Okay fine, you can click No... 😢"}
                  </div>
                </div>
              )}

              {/* Bottom doodles */}
              <svg width="100%" height="40" style={{ marginTop: '0.75rem' }}>
                <path d="M 40 20 Q 55 10 70 20 T 100 20" stroke="#ff69b4" strokeWidth="2" fill="none" />
                <circle cx="150" cy="20" r="4" fill="#ffc0cb" stroke="#333" strokeWidth="1.5" />
                <path d="M 190 12 L 205 20 L 198 32 Z" stroke="#ffb6c1" strokeWidth="2" fill="none" />
                <text x="250" y="25" fontSize="16" fontFamily="Caveat, cursive" fill="#333">♥ ♥</text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Rejected/Sad Stage */}
      {stage === 'rejected' && (
        <div style={{ position: 'relative', animation: 'fadeInBounce 0.6s ease-out' }}>
          <div style={{
            position: 'relative',
            width: '90vw',
            maxWidth: '450px',
            minHeight: '500px',
            backgroundColor: 'white',
            border: '3px solid #333',
            borderRadius: '10px',
            padding: '2rem',
            boxShadow: '8px 8px 0 rgba(0,0,0,0.15)',
            textAlign: 'center',
            transform: 'rotate(-1deg)'
          }}>
            {/* Sad cloud */}
            <svg width="150" height="120" style={{
              position: 'absolute',
              top: '-30px',
              left: '50%',
              transform: 'translateX(-50%)'
            }}>
              <ellipse cx="75" cy="60" rx="40" ry="32" fill="#d1d5db" stroke="#333" strokeWidth="2.5" />
              <ellipse cx="52" cy="68" rx="28" ry="24" fill="#d1d5db" stroke="#333" strokeWidth="2.5" />
              <ellipse cx="98" cy="68" rx="28" ry="24" fill="#d1d5db" stroke="#333" strokeWidth="2.5" />
              {/* Rain drops */}
              <path d="M 60 95 L 56 110" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 75 100 L 71 115" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 90 95 L 86 110" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
            </svg>

            <h1 style={{
              fontSize: '2.5rem',
              fontFamily: 'Permanent Marker, cursive',
              color: '#333',
              marginTop: '4rem',
              marginBottom: '1rem',
              textShadow: '3px 3px 0px #d1d5db',
              letterSpacing: '0.05em'
            }}>
              OH NO...
            </h1>

            <div style={{
                width: '110px',
                height: '110px',
                margin: '0 auto 1rem',
                border: '2px dashed #ffc0cb',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#fff5f7',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <img src="img/dog.jpg" alt="Cute" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

            <p style={{
              fontSize: '1.5rem',
              fontFamily: 'Caveat, cursive',
              fontWeight: 'bold',
              color: '#333',
              marginBottom: '1.5rem'
            }}>
              You really said no...
            </p>

            {/* Sad meme text box */}
            <div style={{ position: 'relative', width: '90%', maxWidth: '350px', height: 'auto', margin: '0 auto 1.5rem', padding: '1rem' }}>
              <svg width="100%" height="100%" viewBox="0 0 350 140" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
                <path
                  d="M 10 10 L 340 10 L 344 14 L 344 126 L 340 130 L 10 130 L 6 126 L 6 14 Z"
                  fill="#fef3c7"
                  stroke="#333"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <div style={{
                position: 'relative',
                padding: '0.75rem',
                zIndex: 1
              }}>
                <p style={{
                  fontSize: '1.25rem',
                  fontFamily: 'Caveat, cursive',
                  fontWeight: 'bold',
                  color: '#333',
                  marginBottom: '0.5rem'
                }}>
                  "huhuhuhu whyyyy..."
                </p>
                <p style={{
                  fontSize: '1rem',
                  fontFamily: 'Caveat, cursive',
                  color: '#666',
                  marginBottom: '0.75rem'
                }}>
                  - Me, heartbroken 2026
                </p>
                <div style={{ fontSize: '2rem', marginTop: '0.5rem' }}>
                  🥺👉👈
                </div>
              </div>
            </div>

            {/* Try again button */}
            <button
              onClick={handleTryAgain}
              style={{
                cursor: 'pointer',
                background: 'none',
                border: 'none',
                padding: 0,
                animation: 'pulse 2s ease-in-out infinite'
              }}
            >
              <div style={{ width: '180px', height: '60px', position: 'relative', margin: '0 auto' }}>
                <svg width="100%" height="100%" viewBox="0 0 220 70" preserveAspectRatio="none">
                  <path
                    d="M 8 8 L 12 12 L 208 12 L 212 8 L 212 58 L 208 62 L 12 62 L 8 58 Z"
                    fill="#fbbf24"
                    stroke="#333"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.1rem',
                  fontFamily: 'Caveat, cursive',
                  fontWeight: 'bold',
                  color: '#333',
                  pointerEvents: 'none'
                }}>
                  Decide Again! 🙏
                </span>
              </div>
            </button>

            <p style={{
              fontSize: '0.9rem',
              fontFamily: 'Caveat, cursive',
              color: '#999',
              marginTop: '1.5rem'
            }}>
              (I promise the buttons will behave this time...)
            </p>
          </div>
        </div>
      )}

      {/* Success Stage - Letter Carousel */}
      {stage === 'success' && (
        <div style={{ position: 'relative', animation: 'fadeInBounce 0.6s ease-out', width: '100%', maxWidth: '800px' }}>
          {/* Starburst background */}
          <svg width="600" height="600" style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: -10
          }}>
            {[...Array(16)].map((_, i) => {
              const angle = (i * 22.5 * Math.PI) / 180;
              const x1 = 50;
              const y1 = 50;
              const x2 = 50 + Math.cos(angle) * 60;
              const y2 = 50 + Math.sin(angle) * 60;
              return (
                <line
                  key={i}
                  x1={`${x1}%`}
                  y1={`${y1}%`}
                  x2={`${x2}%`}
                  y2={`${y2}%`}
                  stroke="#ffc0cb"
                  strokeWidth="3"
                  opacity="0.3"
                />
              );
            })}
          </svg>

          {/* Letter Carousel Container */}
          <div style={{
            position: 'relative',
            width: '90vw',
            maxWidth: '700px',
            minHeight: '480px',
            backgroundColor: 'white',
            border: '3px solid #333',
            borderRadius: '10px',
            padding: '1.5rem',
            boxShadow: '6px 6px 0 rgba(0,0,0,0.15)',
            transform: 'rotate(0.5deg)'
          }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
              <svg width="100" height="50" style={{ margin: '0 auto' }}>
                <path
                  d="M 50 10 L 55 25 L 70 23 L 57 35 L 75 42 L 57 45 L 63 60 L 50 47 L 37 60 L 43 45 L 25 42 L 43 35 L 30 23 L 45 25 Z"
                  fill="#fde047"
                  stroke="#333"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
              
              <h1 style={{
                fontSize: '2rem',
                fontFamily: 'Permanent Marker, cursive',
                color: '#333',
                marginTop: '-0.25rem',
                marginBottom: '0.5rem',
                textShadow: '2px 2px 0px #4ade80'
              }}>
                YOU SAID YES! 💕
              </h1>
              
              <p style={{
                fontSize: '1rem',
                fontFamily: 'Caveat, cursive',
                color: '#666',
                marginBottom: '0.5rem'
              }}>
                Here's what I want to tell you...
              </p>

              {/* Letter counter */}
              <div style={{
                display: 'inline-block',
                padding: '0.4rem 0.8rem',
                backgroundColor: '#fef3c7',
                border: '2px solid #333',
                borderRadius: '12px',
                fontFamily: 'Caveat, cursive',
                fontSize: '0.9rem',
                fontWeight: 'bold'
              }}>
                Letter {currentLetterIndex + 1} of {letters.length}
              </div>
            </div>

            {/* TWO COLUMN LAYOUT */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1.5rem',
              marginBottom: '1.25rem'
            }}>
              {/* LEFT COLUMN - Image */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                {letters[currentLetterIndex].image ? (
                  <div style={{
                    width: '100%',
                    maxWidth: '250px',
                    height: '250px',
                    border: '2.5px solid #333',
                    borderRadius: '6px',
                    overflow: 'hidden',
                    backgroundColor: '#f0f0f0',
                    boxShadow: '3px 3px 0 rgba(0,0,0,0.1)'
                  }}>
                    <img 
                      src={letters[currentLetterIndex].image} 
                      alt="Letter memory"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                ) : (
                  <div style={{
                    width: '100%',
                    maxWidth: '250px',
                    height: '250px',
                    border: '2.5px dashed #ffc0cb',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#fff5f7',
                    boxShadow: '3px 3px 0 rgba(0,0,0,0.05)'
                  }}>
                    <div style={{ textAlign: 'center', color: '#ff69b4', fontFamily: 'Caveat, cursive' }}>
                      <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>📷</div>
                      <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>Add your photo here</div>
                      <div style={{ fontSize: '0.75rem', marginTop: '0.25rem', color: '#999' }}>
                        (Replace in letters array)
                      </div>
                    </div>
                  </div>
                )}

                {/* Decorative hearts under image */}
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  gap: '0.5rem', 
                  marginTop: '0.75rem',
                  fontSize: '1.25rem'
                }}>
                  💕 ❤️ 💗
                </div>
              </div>

              {/* RIGHT COLUMN - Letter Content */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '1.25rem',
                backgroundColor: '#fffef9',
                border: '2px solid #333',
                borderRadius: '6px',
                boxShadow: '2px 2px 0 rgba(0,0,0,0.1)'
              }}>
                {/* Letter Title */}
                <h2 style={{
                  fontSize: '1.5rem',
                  fontFamily: 'Permanent Marker, cursive',
                  color: '#333',
                  textAlign: 'center',
                  marginBottom: '1rem',
                  textShadow: '1.5px 1.5px 0px #ffc0cb'
                }}>
                  {letters[currentLetterIndex].title}
                </h2>

                {/* Letter Content - Scrollable if long */}
                <div style={{
                  fontSize: '1.05rem',
                  fontFamily: 'Caveat, cursive',
                  color: '#333',
                  lineHeight: '1.6',
                  textAlign: 'left',
                  padding: '0.25rem',
                  minHeight: '150px',
                  maxHeight: '220px',
                  overflowY: 'auto'
                }}>
                  {letters[currentLetterIndex].content}
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '1rem',
              padding: '0 0.75rem'
            }}>
              {/* Previous Button */}
              <button
                onClick={prevLetter}
                style={{
                  cursor: 'pointer',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  opacity: letters.length > 1 ? 1 : 0.3,
                  pointerEvents: letters.length > 1 ? 'auto' : 'none'
                }}
              >
                <div style={{ width: '90px', height: '42px', position: 'relative' }}>
                  <svg width="100%" height="100%" viewBox="0 0 110 50" preserveAspectRatio="none">
                    <path
                      d="M 5 5 L 8 8 L 102 8 L 105 5 L 105 42 L 102 45 L 8 45 L 5 42 Z"
                      fill="#fbbf24"
                      stroke="#333"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.95rem',
                    fontFamily: 'Caveat, cursive',
                    fontWeight: 'bold',
                    color: '#333',
                    pointerEvents: 'none'
                  }}>
                    ← Previous
                  </span>
                </div>
              </button>

              {/* Dots indicator */}
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                {letters.map((_, index) => (
                  <div
                    key={index}
                    style={{
                      width: index === currentLetterIndex ? '24px' : '10px',
                      height: '10px',
                      borderRadius: '5px',
                      backgroundColor: index === currentLetterIndex ? '#ff69b4' : '#ffc0cb',
                      border: '2px solid #333',
                      transition: 'all 0.3s ease'
                    }}
                  />
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={nextLetter}
                style={{
                  cursor: 'pointer',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  opacity: letters.length > 1 ? 1 : 0.3,
                  pointerEvents: letters.length > 1 ? 'auto' : 'none'
                }}
              >
                <div style={{ width: '90px', height: '42px', position: 'relative' }}>
                  <svg width="100%" height="100%" viewBox="0 0 110 50" preserveAspectRatio="none">
                    <path
                      d="M 5 5 L 8 8 L 102 8 L 105 5 L 105 42 L 102 45 L 8 45 L 5 42 Z"
                      fill="#4ade80"
                      stroke="#333"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.95rem',
                    fontFamily: 'Caveat, cursive',
                    fontWeight: 'bold',
                    color: '#333',
                    pointerEvents: 'none'
                  }}>
                    Next →
                  </span>
                </div>
              </button>
            </div>

            {/* Footer message */}
            <div style={{
              textAlign: 'center',
              marginTop: '1rem',
              padding: '0.75rem',
              backgroundColor: '#fef3c7',
              border: '2px solid #333',
              borderRadius: '6px'
            }}>
              <p style={{
                fontSize: '1rem',
                fontFamily: 'Caveat, cursive',
                fontWeight: 'bold',
                color: '#333',
                margin: 0
              }}>
                Can't wait to celebrate Valentine's Day with you! 💝
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=Patrick+Hand&family=Permanent+Marker&display=swap');

        @keyframes wiggle {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes fadeInBounce {
          0% { opacity: 0; transform: scale(0.5) rotate(0deg); }
          60% { opacity: 1; transform: scale(1.05) rotate(3deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }

        @keyframes spin-slow {
          from { transform: translateX(-50%) rotate(0deg); }
          to { transform: translateX(-50%) rotate(360deg); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        button:hover {
          filter: brightness(1.05);
        }
      `}</style>
    </div>
  );
}