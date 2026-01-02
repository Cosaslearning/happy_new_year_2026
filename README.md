# 🎉 Happy New Year 2026 - Premium Animated Greeting Card

A stunning, premium animated greeting card to celebrate the New Year with beautiful visual effects, smooth animations, and interactive elements. Built with pure HTML5, CSS3, and vanilla JavaScript - no external libraries required!

![Happy New Year 2026](https://img.shields.io/badge/New-Year-2026-brightgreen)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Features

- 🎊 **Dynamic Year Transition** - Spectacular animation that transforms 2025 into 2026 with confetti burst
- ⌨️ **Typewriter Quote System** - Rotating inspirational quotes displayed with smooth typewriter effect
- 🎈 **Interactive Confetti** - Click anywhere or touch the screen to trigger confetti bursts
- ✨ **Particle System** - Elegant floating particles with mouse interaction effects
- 🪟 **Glassmorphism Design** - Modern frosted glass effect on UI elements
- ⏰ **Real-time Clock** - Live updating date and time display
- 📱 **Fully Responsive** - Optimized for all screen sizes and devices
- 🖥️ **Fullscreen Support** - Automatic fullscreen mode for immersive experience
- ⚡ **Lightweight** - Pure vanilla JavaScript, no external dependencies
- 🎨 **Premium Animations** - Smooth, hardware-accelerated animations

## 🚀 Quick Start

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for best experience)

### Installation

1. **Clone or download** this repository
   ```bash
   git clone https://github.com/yourusername/new-year-2026.git
   cd new-year-2026
   ```

2. **Open the project**
   - Simply open `index.html` in your web browser, or
   - Use a local server for best results:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. **View in browser**
   - Navigate to `http://localhost:8000` (if using a server)
   - Or double-click `index.html` to open directly

## 📁 File Structure

```
New Year/
│
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # JavaScript functionality and effects
├── README.md          # Project documentation (this file)
└── PROJECT_DESCRIPTION.md  # Detailed project description
```

## 🎯 Usage

### Basic Usage

Simply open `index.html` in a web browser. The page will automatically:
1. Display a loading animation
2. Show "Happy New Year" heading with year transition
3. Display rotating inspirational quotes
4. Initialize particle and confetti effects
5. Enter fullscreen mode (if supported)

### Interactive Features

- **Click/Touch**: Click or touch anywhere on the screen to trigger confetti bursts
- **Mouse Movement**: Move your mouse to see particles react to cursor position
- **Hover**: Hover over the quote container to see elevation effect

### Customization

#### Change Quotes

Edit the `wishQuotes` array in `script.js`:

```javascript
const wishQuotes = [
    "Your custom quote here!",
    "Another inspiring message!",
    // Add more quotes...
];
```

#### Adjust Colors

Modify CSS variables in `styles.css`:

```css
:root {
    --gold: #ffd700;           /* Change gold color */
    --cyan-soft: #7dd3fc;       /* Change cyan color */
    --coral: #ff7f50;          /* Change coral color */
    /* ... more colors ... */
}
```

#### Modify Year Transition Timing

Change the delay in `script.js`:

```javascript
function animateYearCountdown() {
    setTimeout(() => {
        // Your code here
    }, 5000); // Change delay (in milliseconds)
}
```

#### Adjust Quote Rotation Speed

Modify the interval in `script.js`:

```javascript
function initializeQuotes() {
    // ...
    quoteRotationInterval = setInterval(rotateQuotes, 9000); // Change interval (in milliseconds)
}
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Advanced styling, animations, and glassmorphism effects
- **Vanilla JavaScript** - All functionality without external libraries
- **Canvas API** - Particle and confetti rendering
- **Google Fonts** - Inter font family

## 🌐 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | Latest | ✅ Fully Supported |
| Firefox | Latest | ✅ Fully Supported |
| Safari | Latest | ✅ Fully Supported |
| Edge | Latest | ✅ Fully Supported |
| Opera | Latest | ✅ Fully Supported |
| Mobile Browsers | Latest | ✅ Fully Supported |

## 📱 Responsive Design

The project is fully responsive and optimized for:
- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktop (1024px and up)
- 🖥️ Large screens (1920px and up)

## 🎨 Design Features

### Color Palette

- **Midnight Blue** (`#0a1128`) - Primary background
- **Gold** (`#ffd700`) - Accent color
- **Cyan** (`#7dd3fc`) - Secondary accent
- **Coral** (`#ff7f50`) - Tertiary accent

### Typography

- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800
- **Responsive Sizing**: Uses `clamp()` for fluid typography

### Animations

- **Loading Spinner**: Rotating animation with pulse effect
- **Year Transition**: Slide-up animation with confetti burst
- **Typewriter**: Character-by-character typing effect
- **Particles**: Smooth floating animation with wobble
- **Confetti**: Physics-based particle system
- **Glassmorphism**: Backdrop filter blur effects

## 🔧 Performance

- **Lightweight**: No external libraries, pure vanilla JavaScript
- **Optimized Animations**: Uses `requestAnimationFrame` for smooth 60fps
- **Efficient Rendering**: Single canvas for all particle effects
- **Hardware Acceleration**: CSS transforms and opacity for GPU acceleration
- **Lazy Loading**: Delayed initialization of animations

## 📝 Code Structure

### HTML (`index.html`)
- Semantic HTML5 structure
- SEO-optimized meta tags
- Accessibility features (ARIA labels)
- Canvas element for particle effects

### CSS (`styles.css`)
- CSS variables for easy theming
- Keyframe animations
- Responsive media queries
- Glassmorphism effects
- Gradient backgrounds

### JavaScript (`script.js`)
- Modular function structure
- Object-oriented particle system
- Event-driven interactions
- Canvas rendering pipeline
- Date/time formatting

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Chandan Mishra**

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- **Google Fonts** - For the Inter font family
- **CSS-Tricks** - For glassmorphism design inspiration
- **MDN Web Docs** - For comprehensive web API documentation

## 📚 Additional Resources

- [PROJECT_DESCRIPTION.md](PROJECT_DESCRIPTION.md) - Detailed project description and code explanations
- [HTML5 Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [JavaScript Best Practices](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

## 🎊 Happy New Year!

Wishing you a wonderful and prosperous New Year! 🎉

---

⭐ If you like this project, please give it a star on GitHub!

