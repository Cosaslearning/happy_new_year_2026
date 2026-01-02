// Premium New Year Wish Quotes
const wishQuotes = [
    "May 2026 bring you endless joy, boundless success, and dreams that come true!",
    "Wishing you a year filled with new opportunities, amazing adventures, and beautiful memories!",
    "May this New Year be the start of something extraordinary in your life!",
    "Here's to a year of growth, happiness, and achieving all your goals!",
    "May 2026 shower you with blessings, love, and prosperity beyond measure!",
    "Wishing you a spectacular year ahead filled with laughter, love, and limitless possibilities!",
    "May the New Year bring you closer to your dreams and fill your heart with hope!",
    "Here's to new beginnings, fresh starts, and a year of incredible achievements!",
    "May 2026 be your best year yet, filled with success, happiness, and wonderful moments!",
    "Wishing you a year of peace, prosperity, and all the happiness your heart can hold!"
];

// Quote Rotation Variables
let currentQuoteIndex = 0;
let quoteRotationInterval;
let isTyping = false;

// DOM Elements
const quoteTextElement = document.getElementById('quote-text');
const typingIndicator = document.getElementById('typing-indicator');
const year2025 = document.getElementById('year-2025');
const year2026 = document.getElementById('year-2026');

// Typewriter Effect for Quotes
function typeWriter(text, element, callback) {
    isTyping = true;
    typingIndicator.style.display = 'flex';
    element.textContent = '';
    element.classList.remove('fade-out');
    element.classList.add('fade-in');
    
    let i = 0;
    const speed = 35; // Typing speed
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            isTyping = false;
            typingIndicator.style.display = 'none';
            if (callback) callback();
        }
    }
    
    type();
}

// Display Quote with Typewriter Effect
function displayQuote(index) {
    if (isTyping) return;
    
    // Fade out current quote
    quoteTextElement.classList.add('fade-out');
    typingIndicator.style.display = 'none';
    
    setTimeout(() => {
        // Type new quote with typewriter effect
        typeWriter(wishQuotes[index], quoteTextElement);
    }, 600);
}

// Rotate Quotes Function
function rotateQuotes() {
    currentQuoteIndex = (currentQuoteIndex + 1) % wishQuotes.length;
    displayQuote(currentQuoteIndex);
}

// Initialize First Quote
function initializeQuotes() {
    // Display first quote after page load delay
    setTimeout(() => {
        displayQuote(0);
    }, 2000);
    
    // Start quote rotation every 9 seconds
    quoteRotationInterval = setInterval(rotateQuotes, 9000);
}

// Global confetti pieces array (shared with particle system)
let confettiPieces = [];

// Mouse position for interactive effects
let mouseX = 0;
let mouseY = 0;
let isMouseMoving = false;

// Premium Confetti System for Year Change - Big Page-Wide Effect
function createConfettiBurst() {
    const canvas = document.getElementById('particles-canvas');
    
    // Premium confetti colors
    const confettiColors = [
        'rgba(255, 215, 0, 0.95)',      // Gold
        'rgba(244, 196, 48, 0.95)',     // Warm Gold
        'rgba(125, 211, 252, 0.9)',     // Soft Cyan
        'rgba(56, 189, 248, 0.9)',      // Medium Cyan
        'rgba(255, 127, 80, 0.9)',      // Coral
        'rgba(255, 107, 107, 0.9)',     // Coral Bright
        'rgba(255, 179, 71, 0.9)'       // Gold Soft
    ];
    
    // Much larger confetti count for whole page coverage
    const confettiCount = 400;
    
    // Create multiple burst points across the page
    const burstPoints = [
        { x: canvas.width / 2, y: canvas.height / 2 },      // Center
        { x: canvas.width / 4, y: canvas.height / 3 },      // Top left area
        { x: canvas.width * 3 / 4, y: canvas.height / 3 }, // Top right area
        { x: canvas.width / 2, y: canvas.height / 4 },      // Top center
        { x: canvas.width / 3, y: canvas.height / 2 },      // Left center
        { x: canvas.width * 2 / 3, y: canvas.height / 2 }  // Right center
    ];
    
    // Create confetti from multiple burst points
    burstPoints.forEach((point, pointIndex) => {
        const piecesPerPoint = Math.floor(confettiCount / burstPoints.length);
        
        for (let i = 0; i < piecesPerPoint; i++) {
            const angle = (Math.PI * 2 * i) / piecesPerPoint + (pointIndex * 0.5);
            const velocity = Math.random() * 12 + 6; // Faster, more spread
            
            confettiPieces.push({
                x: point.x + (Math.random() - 0.5) * 50, // Slight spread from point
                y: point.y + (Math.random() - 0.5) * 50,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity - 3,
                color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                size: Math.random() * 10 + 5, // Bigger pieces (5-15px)
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.3,
                shape: Math.random() > 0.4 ? 'circle' : 'rect', // More variety
                life: 1,
                decay: Math.random() * 0.015 + 0.008 // Slower decay for longer effect
            });
        }
    });
    
    // Also add confetti falling from top across entire width
    for (let i = 0; i < 100; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: -20 - Math.random() * 100, // Start above screen
            vx: (Math.random() - 0.5) * 4, // Horizontal drift
            vy: Math.random() * 3 + 2, // Falling speed
            color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
            size: Math.random() * 8 + 4,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.25,
            shape: Math.random() > 0.5 ? 'circle' : 'rect',
            life: 1,
            decay: Math.random() * 0.01 + 0.005
        });
    }
}

// Continuous confetti from top
function addContinuousConfetti() {
    const canvas = document.getElementById('particles-canvas');
    const confettiColors = [
        'rgba(255, 215, 0, 0.85)',
        'rgba(244, 196, 48, 0.85)',
        'rgba(125, 211, 252, 0.8)',
        'rgba(56, 189, 248, 0.8)',
        'rgba(255, 127, 80, 0.8)',
        'rgba(255, 107, 107, 0.8)',
        'rgba(255, 179, 71, 0.8)'
    ];
    
    // Add confetti pieces falling from top every 200ms for 3 seconds
    let confettiInterval = setInterval(() => {
        for (let i = 0; i < 15; i++) {
            confettiPieces.push({
                x: Math.random() * canvas.width,
                y: -20 - Math.random() * 50,
                vx: (Math.random() - 0.5) * 3,
                vy: Math.random() * 4 + 3,
                color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                size: Math.random() * 8 + 5,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.25,
                shape: Math.random() > 0.5 ? 'circle' : 'rect',
                life: 1,
                decay: Math.random() * 0.01 + 0.005
            });
        }
    }, 200);
    
    // Stop after 3 seconds
    setTimeout(() => {
        clearInterval(confettiInterval);
    }, 3000);
}

// Year Slide Animation (2025 → 2026) with 5 second delay
function animateYearCountdown() {
    // Start slide animation after 5 seconds
    setTimeout(() => {
        // Trigger big confetti burst when year changes
        createConfettiBurst();
        
        // Add continuous confetti falling from top
        addContinuousConfetti();
        
        // 2025 slides up and fades out
        year2025.classList.add('slide-up-out');
        
        // After 2025 starts sliding, 2026 slides up from below
        setTimeout(() => {
            year2026.classList.add('slide-up-in');
        }, 400); // Smooth transition
    }, 5000); // 5 second delay
}

// Premium Particle System - Smooth & Minimal
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Premium color palette
    const colors = [
        'rgba(255, 215, 0, 0.6)',    // Gold
        'rgba(125, 211, 252, 0.5)',   // Soft Cyan
        'rgba(56, 189, 248, 0.5)',    // Medium Cyan
        'rgba(255, 127, 80, 0.5)',    // Coral
        'rgba(255, 107, 107, 0.4)',   // Coral Bright
        'rgba(255, 179, 71, 0.4)'     // Gold Soft
    ];
    
    // Particle class with mouse interaction
    class Particle {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height;
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = -10;
            this.size = Math.random() * 3 + 1.5;
            this.speed = Math.random() * 1.5 + 0.5;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.5 + 0.3;
            this.wobble = Math.random() * 0.02;
            this.wobbleSpeed = Math.random() * 0.03 + 0.01;
            this.wobbleOffset = Math.random() * Math.PI * 2;
            this.baseX = this.x;
            this.baseY = this.y;
        }
        
        update() {
            this.y += this.speed;
            this.x += Math.sin(this.y * this.wobble + this.wobbleOffset) * 1.5;
            this.wobbleOffset += this.wobbleSpeed;
            
            // Interactive mouse effect - particles slightly follow cursor
            if (isMouseMoving) {
                const dx = mouseX - this.x;
                const dy = mouseY - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const maxDistance = 150;
                
                if (distance < maxDistance) {
                    const force = (maxDistance - distance) / maxDistance;
                    this.x += dx * force * 0.02;
                    this.y += dy * force * 0.02;
                }
            }
            
            // Fade in/out at edges
            if (this.y < 50) {
                this.opacity = (this.y / 50) * 0.5;
            } else if (this.y > canvas.height - 50) {
                this.opacity = ((canvas.height - this.y) / 50) * 0.5;
            }
            
            // Reset when off screen
            if (this.y > canvas.height + 10) {
                this.reset();
            }
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            
            // Soft glow
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.restore();
        }
    }
    
    // Create particles
    const particles = [];
    const particleCount = 60; // Minimal, elegant
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
        // Stagger initial positions
        particles[i].y = Math.random() * canvas.height;
    }
    
    // Animation loop - handles both particles and confetti
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw regular particles
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Update and draw confetti pieces
        confettiPieces = confettiPieces.filter(piece => {
            if (piece.life > 0) {
                // Update confetti position
                piece.x += piece.vx;
                piece.y += piece.vy;
                piece.vy += 0.3; // Gravity
                piece.vx *= 0.98; // Air resistance
                piece.rotation += piece.rotationSpeed;
                piece.life -= piece.decay;
                
                // Draw confetti piece with enhanced visibility
                ctx.save();
                ctx.globalAlpha = piece.life;
                ctx.translate(piece.x, piece.y);
                ctx.rotate(piece.rotation);
                
                // Enhanced glow for bigger effect
                ctx.shadowBlur = 20;
                ctx.shadowColor = piece.color;
                ctx.fillStyle = piece.color;
                
                if (piece.shape === 'circle') {
                    ctx.beginPath();
                    ctx.arc(0, 0, piece.size / 2, 0, Math.PI * 2);
                    ctx.fill();
                    // Add outer glow ring
                    ctx.shadowBlur = 30;
                    ctx.globalAlpha = piece.life * 0.3;
                    ctx.fill();
                } else {
                    // Draw rectangle with rounded corners effect
                    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
                    // Add glow effect
                    ctx.shadowBlur = 25;
                    ctx.globalAlpha = piece.life * 0.4;
                    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
                }
                
                ctx.restore();
                
                return true; // Keep this piece
            }
            return false; // Remove this piece
        });
        
        requestAnimationFrame(animate);
    }
    
    // Start animation after delay
    setTimeout(() => {
        animate();
    }, 1000);
    
    // Handle window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Click to trigger confetti
function createClickConfetti(x, y) {
    const canvas = document.getElementById('particles-canvas');
    const confettiColors = [
        'rgba(255, 215, 0, 0.9)',
        'rgba(244, 196, 48, 0.9)',
        'rgba(125, 211, 252, 0.8)',
        'rgba(56, 189, 248, 0.8)',
        'rgba(255, 127, 80, 0.8)',
        'rgba(255, 107, 107, 0.8)',
        'rgba(255, 179, 71, 0.8)'
    ];
    
    // Create smaller burst at click location
    for (let i = 0; i < 30; i++) {
        const angle = (Math.PI * 2 * i) / 30;
        const velocity = Math.random() * 6 + 3;
        
        confettiPieces.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * velocity,
            vy: Math.sin(angle) * velocity - 1,
            color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
            size: Math.random() * 5 + 3,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.2,
            shape: Math.random() > 0.5 ? 'circle' : 'rect',
            life: 1,
            decay: Math.random() * 0.02 + 0.01
        });
    }
}

// Mouse tracking for interactive effects
function initMouseTracking() {
    let mouseMoveTimeout;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        isMouseMoving = true;
        
        clearTimeout(mouseMoveTimeout);
        mouseMoveTimeout = setTimeout(() => {
            isMouseMoving = false;
        }, 100);
    });
    
    // Touch support
    document.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            mouseX = e.touches[0].clientX;
            mouseY = e.touches[0].clientY;
            isMouseMoving = true;
            
            clearTimeout(mouseMoveTimeout);
            mouseMoveTimeout = setTimeout(() => {
                isMouseMoving = false;
            }, 100);
        }
    });
    
    // Click to trigger confetti
    document.addEventListener('click', (e) => {
        createClickConfetti(e.clientX, e.clientY);
    });
    
    // Touch to trigger confetti
    document.addEventListener('touchend', (e) => {
        if (e.changedTouches.length > 0) {
            const touch = e.changedTouches[0];
            createClickConfetti(touch.clientX, touch.clientY);
        }
    });
}


// Loading Animation Handler
function initLoader() {
    const loader = document.getElementById('loader');
    
    // Hide loader after page is fully loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 800); // Show loader for at least 800ms for smooth experience
    });
}

// Fullscreen API Handler - Cross-browser support
function requestFullscreen() {
    const element = document.documentElement;
    
    // Try different fullscreen methods for cross-browser compatibility
    if (element.requestFullscreen) {
        element.requestFullscreen().catch(err => {
            console.log('Fullscreen request failed:', err);
        });
    } else if (element.webkitRequestFullscreen) {
        // Safari
        element.webkitRequestFullscreen();
    } else if (element.mozRequestFullScreen) {
        // Firefox
        element.mozRequestFullScreen();
    } else if (element.msRequestFullscreen) {
        // IE/Edge
        element.msRequestFullscreen();
    } else {
        console.log('Fullscreen API not supported in this browser');
    }
}

// Date and Time Display Functions
function formatDateTime() {
    const now = new Date();
    
    // Format date: "Jan 1, 2026"
    const dateOptions = { month: 'short', day: 'numeric', year: 'numeric' };
    const dateStr = now.toLocaleDateString('en-US', dateOptions);
    
    // Format time: "12:34 PM"
    const timeOptions = { hour: 'numeric', minute: 'numeric', hour12: true };
    const timeStr = now.toLocaleTimeString('en-US', timeOptions);
    
    return `${dateStr} - ${timeStr}`;
}

function updateDateTime() {
    const datetimeElement = document.getElementById('datetime-display');
    if (datetimeElement) {
        datetimeElement.textContent = formatDateTime();
    }
}

function initDateTime() {
    // Initial update
    updateDateTime();
    
    // Update every second
    setInterval(updateDateTime, 1000);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize loader
    initLoader();
    
    // Initialize years - 2025 visible, 2026 hidden
    year2025.style.display = 'block';
    year2026.style.display = 'block';
    
    // Initialize features
    initializeQuotes();
    initParticles();
    animateYearCountdown();
    initMouseTracking();
    initDateTime();
    
    // Request fullscreen after a short delay to allow user interaction
    // Note: Some browsers require user interaction, so we try after page load
    setTimeout(() => {
        requestFullscreen();
    }, 500);
});
