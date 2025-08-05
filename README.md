# WebBlog

A modern, responsive blog page built with HTML, CSS, and JavaScript. Features include dark/light mode toggle, article previews, and contact section.

## 🌐 Demo

> Live preview not available in this repo, but you can run the project locally.

## 📁 Project Structure

```
project/
│
├── index.html         # Main HTML file
├── style.css          # Stylesheet for layout and design
├── script.js          # JavaScript for interactivity (dark mode toggle)
└── img/
    ├── logo.png       # Light mode logo
    ├── logol.png      # Dark mode logo
    ├── b1.jpg         # Article 1 image
    ├── b2.jpg         # Article 2 image
    └── b3.jpg         # Article 3 image
```

## ✨ Features

- Responsive navigation bar
- Dark/Light mode toggle (with icon change)
- Smooth article grid layout
- CSS hover effects
- Persistent theme with `localStorage`
- Clean, minimal UI

## 🛠️ Setup Instructions

1. Clone the repository or download the ZIP.
2. Make sure all images are placed in the `/img` directory.
3. Open `index.html` in your browser.

## 🌙 Dark Mode

The toggle button switches the website between dark and light themes. The current mode is saved in local storage and applied on the next visit.

```js
// Toggle logic (inside script.js)
localStorage.setItem("theme", isDark ? "dark" : "light");
```

## 🧑‍💻 Author

- **Waleed Omer** - [GitHub](https://github.com/WaleedOmer27)
- 📧 waleedomer27@gmail.com

## 📜 License

This project is licensed for personal and educational use.