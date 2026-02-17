# Wild Fang Esports - Official Website

Professional esports organization website for **Wild Fang** — where elite gamers become legends.

## 🎮 Project Structure

The website is split into three main files for better organization and maintainability:

```
Wild_fang/
├── index.html          # HTML structure and content
├── styles.css          # All styling and responsive design
├── script.js           # Interactivity and functionality
├── README.md           # This file
└── app.html            # Original single-file version (deprecated)
```

## 📋 File Descriptions

### `index.html`
- Contains all HTML markup and structure
- Includes navigation, hero section, team roster, tournaments, media gallery, streams, sponsors, merchandise, and contact forms
- Links to `styles.css` and `script.js`

### `styles.css`
- Complete styling using CSS custom properties (variables)
- Cyberpunk/esports theme with neon accents
- Fully responsive design (mobile, tablet, desktop)
- Animations and hover effects
- Dark mode optimized

### `script.js`
- Particle animation system
- Mobile menu toggle
- Scroll reveal animations
- Toast notifications
- Navigation highlighting on scroll
- Form handling (tryouts & contact)
- Merchandise cart functionality
- Size selection for products

## 🚀 Quick Start

1. **Open in Browser**
   - Simply open `index.html` in any modern web browser
   - All files should be in the same directory

2. **Local Development**
   ```bash
   # If using Python 3
   python -m http.server 8000
   
   # If using Python 2
   python -m SimpleHTTPServer 8000
   
   # Then visit: http://localhost:8000
   ```

3. **Deploy to GitHub Pages**
   - Push all files to your GitHub repository
   - Enable GitHub Pages in repository settings
   - Website will be live at: `https://username.github.io/Wild_fang`

## 🎨 Design System

### Color Palette
- **Primary Dark**: `#030508` (Black)
- **Secondary Dark**: `#080d14` (Deep)
- **Cards**: `#0c1420`
- **Primary Red**: `#e8001c` (Red)
- **Primary Cyan**: `#00c8ff` (Neon)
- **Text**: `#f0f4f8` (White)
- **Muted**: `#8899aa` (Gray)

### Typography
- **Headers**: 'Orbitron' (Sans-serif)
- **Body**: 'Rajdhani' (Sans-serif)
- **Monospace**: 'Share Tech Mono'

### Responsive Breakpoints
- **Desktop**: 1024px+
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 📱 Sections

1. **Hero** - Eye-catching banner with branding
2. **About** - Organization info and stats
3. **Roster** - Team member profiles with social links
4. **Tournaments** - Competition history and prize earnings
5. **Media** - Gallery and highlight videos
6. **Streams** - Live stream embed and VOD links
7. **Sponsors** - Partner logos and tier system
8. **Merchandise** - Product catalog with cart functionality
9. **Tryouts** - Application form for new players
10. **Contact** - Contact information and message form
11. **Footer** - Navigation links and branding

## ⚙️ Features

✅ Fully responsive design  
✅ Smooth scroll animations  
✅ Mobile hamburger menu  
✅ Toast notifications  
✅ Merchandise cart system  
✅ Live Twitch embed  
✅ Contact & tryout forms  
✅ Optimized performance  
✅ SEO-friendly meta tags  
✅ Accessible HTML structure  

## 🔧 Customization

### Update Colors
Edit CSS variables in `styles.css`:
```css
:root {
  --red: #e8001c;
  --neon: #00c8ff;
  /* Update other colors here */
}
```

### Add Team Members
Add new player cards in `index.html` under the `#roster` section:
```html
<div class="player-card reveal">
  <div class="player-avatar">
    <div class="player-avatar-letter">Y</div>
  </div>
  <div class="player-info">
    <div class="player-tag">YourName</div>
    <div class="player-role">Your Role</div>
    <!-- More content -->
  </div>
</div>
```

### Update Merchandise
Edit products in the `#merch` section with images and pricing.

## 📐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Performance Tips

- Images are loaded from CDN (Unsplash)
- CSS is minified for production
- Lazy loading for scroll animations
- Optimized for Core Web Vitals

## 📞 Contact & Support

- Email: contact@wildfang.gg
- Sponsorships: sponsors@wildfang.gg
- Media: media@wildfang.gg
- Discord: discord.gg/wildfang

## 📄 License

© 2025 Wild Fang Esports. All rights reserved.

---

**Ready to join the team?** Apply now and become part of Wild Fang legend!
