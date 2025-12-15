# 📷 Photo Gallery App

<div align="center">

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-1.13.2-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4.1.18-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A stunning, responsive photo gallery powered by Lorem Picsum API**

[View Demo](#) · [Report Bug](#) · [Request Feature](#)

</div>

---

## 📋 Overview

An elegant photo gallery application that fetches and displays beautiful images from the Lorem Picsum API. Built with React 19, Axios, and Tailwind CSS, featuring smooth animations, responsive design, and intuitive pagination.

### ✨ Key Features

- 🎨 **Beautiful UI** - Gradient designs with smooth animations
- 📱 **Fully Responsive** - Perfect on all devices (mobile, tablet, desktop)
- 🖼️ **High-Quality Images** - 30 images per page from Lorem Picsum
- ⚡ **Fast Loading** - Lazy loading with loading states
- 🔄 **Pagination** - Easy navigation through thousands of photos
- 🎭 **Hover Effects** - Beautiful overlays showing photographer info
- 📊 **Loading States** - Animated spinner during data fetch
- 🎯 **Clean Code** - Well-commented and organized for easy understanding

---

## 🎬 Features Breakdown

### Core Functionality
- **API Integration**: Fetches images from Lorem Picsum API using Axios
- **Pagination**: Navigate through pages to see more photos
- **Responsive Grid**: 1/2/3/4 columns based on screen size
- **Loading States**: Shows spinner while fetching data
- **Error Handling**: Gracefully handles API errors
- **Lazy Loading**: Images load as they come into view

### UI/UX Features
- Gradient header with amber-orange theme
- Hover overlays revealing photographer name and dimensions
- Smooth page transitions with scroll-to-top
- Disabled state for previous button on page 1
- Loading spinner with animation
- Empty state with helpful message
- Sticky footer with pagination controls
- Attribution to Lorem Picsum

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mikeydebug/Gallery.git
   cd photo-gallery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173
   ```

---

## 🛠️ Built With

| Technology | Purpose | Version |
|-----------|---------|---------|
| **React** | UI Framework | 19.2.0 |
| **Vite** | Build Tool & Dev Server | 7.2.5 |
| **Axios** | HTTP Client for API calls | 1.13.2 |
| **Tailwind CSS** | Styling Framework | 4.1.18 |
| **Lorem Picsum API** | Image Source | v2 |

---

## 📁 Project Structure

```
photo-gallery/
├── src/
│   ├── App.jsx                   # Main app component (all code!)
│   ├── main.jsx                  # Application entry point
│   ├── index.css                 # Global styles
│   └── assets/                   # Static assets
├── public/                       # Public assets
├── index.html                    # HTML template
├── package.json                  # Dependencies & scripts
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind configuration
└── eslint.config.js              # ESLint configuration
```

---

## 💻 Code Structure

The entire app is built in a single `App.jsx` file for simplicity:

### State Management
```javascript
const [userdata, setUserdata] = useState([])  // Stores fetched images
const [page, setPage] = useState(1)           // Current page number
const [loading, setLoading] = useState(false) // Loading state
```

### Key Functions
- **getData()**: Fetches images from Lorem Picsum API
- **useEffect()**: Triggers data fetch when page changes

### API Endpoint
```
https://picsum.photos/v2/list?page=${page}&limit=30
```

---

## 📖 How It Works

### 1. Initial Load
- App starts with page = 1
- useEffect triggers getData()
- Axios fetches 30 images from API
- Images displayed in responsive grid

### 2. Pagination
- User clicks "Next" button
- Page number increases by 1
- useEffect detects page change
- New images fetched and displayed
- Page scrolls to top for better UX

### 3. Image Display
- Each image shows photographer name on hover
- Click opens full resolution image in new tab
- Lazy loading improves performance
- Grid adjusts based on screen size

### 4. Loading States
- Loading spinner shows during fetch
- Previous button disabled on page 1
- Empty state if no images found
- Error handling for failed requests

---

## 🎨 Design Philosophy

This app follows modern web design principles:

- **Visual Hierarchy** - Clear header, content, and footer sections
- **Color Psychology** - Amber/orange for energy and creativity
- **Responsiveness** - Mobile-first approach
- **Micro-interactions** - Smooth hover and click animations
- **Performance** - Lazy loading and optimized images
- **Accessibility** - Semantic HTML and alt text

---

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

Creates an optimized build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

### Deploy Options

- **Vercel** - One-click deployment from GitHub
- **Netlify** - Drag and drop the `dist` folder
- **GitHub Pages** - Use GitHub Actions
- **Railway** - Connect repo and deploy

---

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🎯 Use Cases

This gallery app is perfect for:

- 📸 Photography portfolios
- 🎨 Design inspiration boards
- 🖼️ Image browsing applications
- 🎓 Learning React and API integration
- 💼 Stock photo websites
- 🌐 Content discovery platforms

---

## 🔧 Customization Guide

### Change Images Per Page
```javascript
// In getData function, modify the limit parameter:
const response = await Axios.get(
  `https://picsum.photos/v2/list?page=${page}&limit=50` // Change 30 to 50
)
```

### Modify Grid Layout
```javascript
// Change number of columns:
className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5'
```

### Change Color Theme
```javascript
// Replace amber/orange with your colors:
from-amber-500 to-orange-600  // Header
from-blue-500 to-purple-600   // Try this!
```

### Add Search Functionality
```javascript
// Add search state:
const [search, setSearch] = useState('')

// Filter images:
const filteredImages = userdata.filter(item => 
  item.author.toLowerCase().includes(search.toLowerCase())
)
```

---

## 📚 Learning Resources

This project teaches:

- **React Hooks** - useState, useEffect
- **API Integration** - Axios for HTTP requests
- **Async/Await** - Modern JavaScript patterns
- **Conditional Rendering** - Based on state
- **Array Methods** - map for rendering lists
- **Responsive Design** - Tailwind CSS grid
- **Loading States** - UX best practices
- **Error Handling** - Try-catch blocks

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Mayank Soni**

- Portfolio: [mikeydebug.github.io](https://mikeydebug.github.io/portfolio/)
- GitHub: [@mikeydebug](https://github.com/mikeydebug)

---

## 🙏 Acknowledgments

- [Lorem Picsum](https://picsum.photos) for providing free images
- React team for an amazing framework
- Axios for simple HTTP requests
- Vite for blazing fast development
- Tailwind CSS for beautiful styling

---

## 🗺️ Roadmap

Future enhancements:

- [ ] Add search functionality
- [ ] Implement favorites/bookmarks
- [ ] Add image lightbox/modal
- [ ] Include filter by photographer
- [ ] Add image download feature
- [ ] Implement infinite scroll
- [ ] Add keyboard navigation
- [ ] Include image sharing options
- [ ] Add dark/light mode toggle
- [ ] Implement image categories

---

## 🐛 Known Issues

None currently! Report bugs via GitHub Issues.

---

## 📊 Performance

- Initial load: ~1s (depends on network)
- Page navigation: ~500ms
- 30 images per page (optimized)
- Lazy loading for better performance
- Responsive images based on viewport

---

<div align="center">

**⭐ Star this repo if you find it helpful! ⭐**

Made with ❤️ by Mayank Soni

</div>
