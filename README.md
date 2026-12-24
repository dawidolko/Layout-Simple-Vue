<p align="center">
  <a href="https://simplelayout.dawidolko.pl/"><img src="docs/readme/banner.webp" alt="Layout Simple: the business website with its slider and side menu" width="100%"></a>
</p>

# Layout-Simple-Vue

> 🚀 **Modern Business Website Layout** - Build responsive corporate websites with Vue.js component architecture and modular design

![Vue.js](https://img.shields.io/badge/Vue.js-3.2-4FC08D?logo=vuedotjs&logoColor=white)
![Vue CLI](https://img.shields.io/badge/Vue%20CLI-5-4FC08D?logo=vuedotjs&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-per%20component-1572B6?logo=css3&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**Live site:** [simplelayout.dawidolko.pl](https://simplelayout.dawidolko.pl/) · **Documentation:** [PDF](docs/Documentation.pdf)

## 📋 Description

Welcome to the **Layout-Simple** repository! This Vue.js-based business website demonstrates a professional, component-driven architecture with clean separation of data and presentation. The project features a fully responsive layout, modular components, carousel sliders, newsletter subscription, and dynamic content rendering.

Built with Vue.js 3 and organized with separate data files for easy content management, this project showcases best practices in modern frontend development. Perfect for learning component-based architecture, responsive design patterns, and maintainable code structure for corporate websites.

## 📁 Repository Structure

```
Layout-Simple-Vue/
├── 📁 frontend/
│   ├── 📁 public/
│   │   └── 📄 index.html                # Main HTML entry point
│   ├── 📁 src/
│   │   ├── 🖼️ assets/                   # Logo and media resources
│   │   ├── ⚛️ components/               # Vue components
│   │   │   ├── 📰 MainAktualnosci.vue   # News section
│   │   │   ├── 🏭 MainBranze.vue        # Industries section
│   │   │   ├── 📧 MainFooter.vue        # Footer with contact form
│   │   │   ├── 🏢 MainLogaFirm.vue      # Partner company logos
│   │   │   ├── 🧭 MainNavbar.vue        # Main navigation
│   │   │   ├── 📦 MainProdukty.vue      # Products display
│   │   │   ├── 📋 MainSidebar.vue       # Sidebar menu
│   │   │   ├── 🎬 MainSlider.vue        # Image carousel
│   │   │   ├── 🛠️ MainUslugi.vue        # Services section
│   │   │   ├── AppCarousel.vue          # Carousel shared by the sections
│   │   │   └── SupportLinks.vue         # Support links in the footer
│   │   ├── 📊 data/                     # Separated data files
│   │   │   ├── AktualnosciScript.js     # News content data
│   │   │   ├── BranzeScript.js          # Industries data
│   │   │   ├── FooterScript.js          # Footer information
│   │   │   ├── LogaFirmScript.js        # Partner logos
│   │   │   ├── NavbarScript.js          # Navbar logic
│   │   │   ├── ProduktyScript.js        # Products data
│   │   │   ├── SidebarScript.js         # Sidebar logic
│   │   │   ├── SliderScript.js          # Carousel images
│   │   │   └── UslugiScript.js          # Services data
│   │   ├── 🎨 styles/                   # Component CSS files
│   │   │   ├── NavbarStyle.css
│   │   │   ├── SidebarStyle.css
│   │   │   ├── SliderStyle.css
│   │   │   ├── BranzeStyle.css
│   │   │   ├── ProduktyStyle.css
│   │   │   ├── UslugiStyle.css
│   │   │   ├── AktualnosciStyle.css
│   │   │   ├── LogaFirmStyle.css
│   │   │   ├── CarouselStyle.css
│   │   │   └── FooterStyle.css
│   │   ├── 📄 views/                    # Page views
│   │   │   └── HomeView.vue
│   │   ├── 💻 App.vue                   # Main application component
│   │   └── 🚀 main.js                   # Vue entry point
│   ├── 📁 scripts/                      # Prerendering of the page after the build
│   ├── 📦 package.json                  # Node.js dependencies
│   ├── 🔒 package-lock.json             # Dependency lock file
│   ├── ⚙️ vue.config.js                 # Vue CLI configuration
│   ├── 🔧 start.bat                     # Windows startup script
│   ├── 🔧 start.sh                      # Linux/macOS startup script
│   └── 📖 README.md                     # Frontend documentation
├── 📁 tasks/                            # Design the layout was built from
│   ├── 🖼️ simple.webp                   # Desktop preview
│   ├── 📱 simple 768.webp               # Tablet preview
│   └── 📱 simple 320.webp               # Mobile preview
├── 📁 docs/                             # Documentation and Lighthouse reports
├── 📝 CHANGELOG                         # Version history
├── 📄 LICENSE                           # Project license
└── 📖 README.md                         # Main documentation
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/dawidolko/Layout-Simple-Vue.git
cd Layout-Simple-Vue
```

### 2. Install Dependencies

```bash
cd frontend
npm install
```

### 3. Start Development Server

#### Windows:

```bash
start.bat
```

#### Linux/macOS:

```bash
bash start.sh
```

#### Manual Start:

```bash
npm run serve
```

- Access the application at [http://localhost:8080](http://localhost:8080)

Other commands: `npm run build` creates the production build in `dist/` and `npm run lint` runs ESLint over the project.

## ⚙️ System Requirements

### **Essential Tools:**

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager
- **Modern Web Browser** (Chrome, Firefox, Safari, Edge)
- **Git** for version control

### **Development Environment:**

- **Vue.js 3** with single-file components
- **Vue CLI 5** as the development server and build tool
- **Code Editor** (VS Code, WebStorm, Sublime Text)
- **Vue DevTools** browser extension (recommended)

### **Recommended Extensions:**

- **Volar** for Vue 3 support in VS Code
- **ESLint** for JavaScript code quality
- **Prettier** for code formatting
- **Live Server** for development
- **Vue VSCode Snippets** for faster development

### **Vue.js Ecosystem:**

- **Vue 3** - Progressive JavaScript framework
- **Vue Router** (only if more pages are needed, this is a one-page layout)
- **ES6+** modern JavaScript features
- **CSS3** for styling

## ✨ Key Features

### **🧭 Navigation System**

- **Navbar Component**: Main navigation with sections (Industries, Products, Services, News, Contact, References)
- **Sidebar Component**: Extended menu with social media links (Facebook, LinkedIn)
- Responsive mobile-friendly navigation
- Smooth scrolling to sections

### **🎬 Interactive Slider**

- Image carousel with automatic rotation, built on Embla Carousel
- Newsletter subscription form (a demonstration, no address is saved)
- Touch-friendly swipe support
- Responsive image loading

### **🏭 Industries Section (Branze)**

- 9 industry categories with interactive hover effects
- Gray background transition on hover
- Grid-based responsive layout
- Icon and text combinations

### **📦 Products Display (Produkty)**

- 10 circular product elements, each with its product name
- Modern card-based design
- Hover animations and effects
- Responsive grid system

### **🛠️ Services Section (Uslugi)**

- Service icons with descriptions
- Clean, professional presentation
- Icon-text combinations
- Flexible content management

### **📰 News Section (Aktualnosci)**

- News article slider/carousel
- Dynamic content loading from data files
- Image and text preview cards
- Previous and next buttons

### **📧 Footer with Contact**

- Contact form with validation (a demonstration, no message is sent)
- Company contact details
- Social media integration
- Partner company logos slider

### **📊 Data-Driven Architecture**

- Separate data files in `data/` directory
- Easy content updates without touching components
- Centralized content management
- Plain JavaScript arrays and objects

### **🎨 Modular Styling**

- Component-specific CSS files
- Maintainable and scalable styles
- Styles of a section are easy to find by its name
- Easy customization and theming

### **📱 Responsive Design**

- Prepared from three designs (320px, 768px, desktop)
- Flexbox and CSS Grid layouts
- Touch-friendly interface
- Cross-browser compatibility

## 🛠️ Technologies Used

- **Vue.js 3** - Modern progressive JavaScript framework
- **JavaScript (ES6+)** - Component logic and interactivity
- **CSS3** - Styling with component-specific stylesheets
- **HTML5** - Semantic markup structure
- **Node.js** - Development environment
- **Embla Carousel** - Slider, news, logos and contact carousels
- **Vue CLI** - Development server, build and linting
- **NPM** - Package management
- **Git** - Version control

## 🖼️ Preview

### Desktop View

[<img src="tasks/simple.webp" width="80%" alt="The whole layout on a desktop screen, from the slider to the contact section"/>](tasks/simple.webp)

### Tablet and Mobile View

| Tablet (768px) | Mobile (320px) |
| -------------- | -------------- |
| <img src="tasks/simple%20768.webp" width="320" alt="The whole layout on a 768 px wide tablet"/> | <img src="tasks/simple%20320.webp" width="200" alt="The whole layout on a 320 px wide phone"/> |

### Live Site

| Desktop | Mobile |
| ------- | ------ |
| ![The live site on a desktop screen](docs/readme/desktop.webp) | <img src="docs/readme/mobile.webp" width="240" alt="The live site on a phone"/> |

### Lighthouse

| Lighthouse, desktop | Lighthouse, mobile |
| ------------------- | ------------------ |
| ![Lighthouse report for desktop](docs/lighthouse/desktop.webp) | ![Lighthouse report for mobile](docs/lighthouse/mobile.webp) |

## 🎬 Demo

<p align="center">
  <img src="docs/readme/demo.webp" alt="A short scroll through the live site" width="80%">
</p>

## 📖 Component Overview

### **MainNavbar.vue**

Main navigation bar with menu items and responsive behavior for mobile devices.

### **MainSidebar.vue**

Extended sidebar menu with additional links including: Menu, Industries, Products, Services, News, Contact, About Us, Awards, Investor Relations, Partners, Careers, Customer Zone. Includes social media icons.

### **MainSlider.vue**

Image carousel component with newsletter subscription form and automatic slide rotation.

### **MainBranze.vue**

Industries section displaying 9 different industry categories with interactive hover effects (background turns gray).

### **MainProdukty.vue**

Products display featuring 10 circular elements with product names in a responsive grid layout.

### **MainUslugi.vue**

Services section with icons and descriptions showcasing company offerings.

### **MainAktualnosci.vue**

News section with article slider displaying latest company news and updates.

### **MainFooter.vue**

Contact section with form, contact details, social media icons, and a link back to the top of the page.

### **MainLogaFirm.vue**

Partner company logos carousel in the footer section.

### **AppCarousel.vue**

The carousel behind the slider, the news, the partner logos and the contact boxes on small screens, with previous and next buttons and optional dots.

## 📝 Content Management

The content of the sections is stored in separate files in the `src/data/` directory:

- **AktualnosciScript.js** - News articles and updates
- **BranzeScript.js** - Industry categories, images and descriptions
- **FooterScript.js** - Contact information and footer content
- **ProduktyScript.js** - Product names and details
- **SliderScript.js** - Carousel images and captions
- **LogaFirmScript.js** - Partner company logos
- **UslugiScript.js** - Service descriptions

This separation allows easy content updates without modifying Vue components.

## 🎨 Styling Guide

Each component has a dedicated CSS file in `src/styles/` for easy customization:

- Modify colors, fonts, and spacing in individual style files
- Maintain consistency across components
- Few style conflicts, because every section has its own class names
- Easy theme implementation

## 📊 Project Status

✅ **Completed** - Fully functional business website layout!

## 🤝 Contributing

Contributions are highly welcomed! Here's how you can help:

- 🐛 **Report bugs** - Found an issue? Let us know!
- 💡 **Suggest improvements** - Have ideas for better features?
- 🔧 **Submit pull requests** - Share your enhancements and solutions
- 📖 **Improve documentation** - Help make the project clearer

Feel free to open issues or reach out through GitHub for any questions or suggestions.

## 👨‍💻 Author

Created by **Dawid Olko** - Developed as part of **PHP Developer internship program**.

## ♿ Accessibility

An accessibility panel in the corner of every page changes text size, contrast, font and motion, and remembers the choice on the device. It sits on top of the markup and does not replace accessible markup.

## ❤️ Support

Like the project? You can support it with [GitHub Sponsors](https://github.com/sponsors/dawidolko) or [Buy Coffee](https://buycoffee.to/dawidolko).

## 📄 License

This project is open source and available under the [MIT License](LICENSE). Fonts and other third-party material keep their own licences, listed in [CREDITS.md](CREDITS.md).

---

⭐ **Found this helpful?** Give it a star and share with fellow Vue.js developers!
