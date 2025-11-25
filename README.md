# BlogManager - Article Management with Local Persistence

A simple blog application for creating, editing, and deleting articles with local persistence, built using **React**, **TypeScript**, and **TailwindCSS**. Articles are saved in the browser's `localStorage`, so they remain available even after refreshing the page.

---
## Features

✅ Create new articles
✅ Edit existing articles
✅ Delete articles
✅ Local storage persistence
✅ Responsive design with TailwindCSS

---
## Technologies Used

- **React** (with Vite)
- **TypeScript**
- **TailwindCSS** (for styling)
- **localStorage** (for data persistence)
- **ESLint** (code linting and quality)
- **Prettier** (code formatting)

---
## Project Setup

1. **Create the project with Vite**:
   ```bash
   npm create vite@latest
   ```


2. **Install dependencies**:
```
cd blogmanager
npm install
npm install --save-dev --save-exact prettier
npm install eslint --save-dev
npm install react-router-dom
npm install tailwindcss @tailwindcss/vite
```

3. **Configure TailwindCSS**:

Update ```vite.config.js``` with your project paths
```
export default defineConfig({
  plugins: [
    react(),
  tailwindcss(),
  ],  
})
```

Add Tailwind directives to your CSS file

---
## Running the Project
To start the application in development mode:
npm run dev
The app will be available at the address shown in the terminal (usually http://localhost:5173).

---
## Author
Clément MARTIN-FASQUEL

---
## Acknowledgments
This project was inspired by and developed with the help of:

Grafikart.fr - React Tutorials

---
## License
This project is licensed under the MIT License.