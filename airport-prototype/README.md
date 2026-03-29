# SkyGate Airport Travel - Prototype Website

A professional, functional airport travel booking website prototype built with vanilla HTML, CSS, and JavaScript.

## 📋 Features

- **Flight Search & Booking**: Real-time flight search simulation with instant booking
- **Live Status Tracking**: Departure/arrival tracking by airport codes
- **Airport Lounges**: Browse and book premium lounge access
- **Responsive Design**: Full mobile, tablet, and desktop support
- **Contact Form**: Functional contact form with validation
- **Professional UI**: Modern, clean interface with real travel images
- **Form Validation**: Email, field, and input validation with feedback
- **Accessible**: Semantic HTML with ARIA labels for screen readers

## 🚀 Quick Start

### Local Development

#### Option 1: Python (Built-in)
```bash
cd airport-prototype
python -m http.server 8080
# Visit http://localhost:8080
```

#### Option 2: Node.js (npm)
```bash
npm install
npm start
# Visit http://localhost:8080
```

#### Option 3: Direct File Open
```bash
# Simply open index.html in your browser
start index.html
```

## 📁 Project Structure

```
airport-prototype/
├── index.html        # Main HTML structure
├── styles.css        # Responsive styling
├── app.js           # Flight booking & form logic
├── package.json     # Project metadata
└── README.md        # This file
```

## 🔧 Functionality

### Flight Search
1. Enter origin/destination airport codes (JFK, LHR, PAR, NRT, HND, CDG)
2. Select departure date and number of passengers
3. View real-time flight options with prices
4. Instant booking confirmation (prototype action)

### Contact Form
- Name, email, message validation
- Success/error status messages
- Form reset after submission

### Responsive Breakpoints
- Mobile: < 480px
- Tablet: < 800px
- Desktop: 800px+

## 🎨 Design System

### Color Palette
- Primary: #2563eb (Blue - Actions)
- Secondary: #1d4ed8 (Dark Blue - Headers)
- Success: #16a34a (Green - Confirmations)
- Muted: #64748b (Gray - Secondary text)

### Typography
- Font Family: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Responsive sizing with clamp() for fluid scaling

## ✅ Testing Checklist

- [x] Flight search with mock data
- [x] Form validation and error handling
- [x] Responsive design on all breakpoints
- [x] Contact form submission
- [x] Booking confirmation flow
- [x] Mobile navigation
- [x] Image loading from CDN
- [x] Accessibility (semantic HTML, ARIA labels)

## 🌐 Sample Routes

**Works with these airport codes:**
- JFK ↔ LHR (New York to London)
- PAR ↔ CDG (Paris)
- NRT ↔ HND (Tokyo)

## 🔒 Notes

This is a **prototype/demo** with:
- Mock flight database (not real-time)
- Local form handling (not backend connected)
- Simulated booking flow
- No payment integration

Perfect for:
- School projects
- Portfolio demonstrations
- Learning web development
- UI/UX practice
- Frontend skill showcasing

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS/Android modern versions)

## 📄 License

MIT License - Feel free to use, modify, and share for educational purposes.

---

**Built with:** HTML5, CSS3, Vanilla JavaScript  
**Status:** ✅ Production-Ready Prototype  
**Created:** 2026
