# RealShip Web Development Agency – Animated Portfolio Website

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-Frontend-646CFF?logo=vite)
![Three.js](https://img.shields.io/badge/Three.js-3D-black?logo=three.js)
![React Three Fiber](https://img.shields.io/badge/React--Three--Fiber-3D-orange)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-Styling-38B2AC?logo=tailwind-css)

## Overview

This project was developed as a **web development assignment** to demonstrate the practical use of **modern website animations**, **interactive user interfaces**, and **3D graphics** in a responsive web application.

It is a website project given to me by my Animation lecturer Dr. E. Ozioko to practice website animation. It was programmed using several Javascript frameworks.

Rather than building a traditional static portfolio, the objective was to showcase how immersive animations and 3D elements can improve user engagement and create a more modern browsing experience.

The website represents a fictional web development agency named **RealShip Webdev Agency**, featuring animated sections, smooth transitions, interactive models, and a dedicated contact page.

---

## Assignment Objectives

The primary goals of this project are to:

- Demonstrate the implementation of modern web animations.
- Showcase the integration of interactive 3D models into a React application.
- Create a responsive and visually engaging user interface.
- Apply component-based architecture using React.
- Explore modern frontend development tools and libraries.

---

## Key Features

- Responsive modern landing page
- Smooth scrolling animations
- Interactive navigation
- Animated section transitions
- Dedicated Contact page
- Interactive 3D Earth model
- Animated starfield background
- Responsive layout for desktop and mobile devices

---

## Animation Technologies Used

One of the main objectives of this assignment was to explore how advanced animations can enhance user experience.

The project combines several modern JavaScript libraries to achieve this.

### Framer Motion

Framer Motion powers the majority of the interface animations, including:

- Section entrance animations
- Fade effects
- Sliding transitions
- Motion variants
- Interactive UI elements

This library makes it easy to create smooth and performant animations using React components.

---

### Three.js

Three.js is the JavaScript library responsible for rendering real-time 3D graphics inside the browser using WebGL.

It provides the rendering engine used to display the interactive 3D objects featured throughout the website.

---

### React Three Fiber

React Three Fiber is a React renderer for Three.js.

Instead of writing raw Three.js code, React Three Fiber allows 3D scenes to be built using React components, making the development process cleaner and easier to manage.

It is used to render:

- Interactive Earth model
- Scene lighting
- Camera controls
- 3D environment

---

### React Three Drei

The project also utilizes **@react-three/drei**, a helper library that provides reusable components for React Three Fiber.

It simplifies common 3D tasks such as:

- Loading 3D models
- Orbit controls
- Environment setup
- Lighting utilities
- Performance helpers

---

## 3D Elements

A major highlight of this assignment is the implementation of interactive 3D graphics.

The project includes:

- 🌍 Interactive rotating Earth model on the Contact page
- ⭐ Animated starfield background
- 🎥 Dynamic camera positioning
- 💡 Realistic scene lighting
- 🖱️ User interaction with the 3D scene

These elements demonstrate how Three.js can be integrated into modern React applications to create immersive user experiences.

---

## Built With

- React
- Vite
- React Router
- Tailwind CSS
- Framer Motion
- Three.js
- React Three Fiber
- React Three Drei
- EmailJS

---

## Project Structure

```
src/
│
├── assets/
├── components/
├── constants/
├── hoc/
├── pages/
├── styles/
├── utils/
├── App.jsx
└── main.jsx
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/Kraizzy/ANIMATION-ASSIGNMENT.git
```

Navigate into the project:

```bash
cd kizito-assignment
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## Learning Outcomes

Through this assignment, the following concepts were explored:

- Component-based architecture in React
- Responsive web design
- Modern animation techniques
- Interactive 3D graphics on the web
- Client-side routing using React Router
- State management with React Hooks
- Integrating third-party APIs (EmailJS)
- Organizing scalable React projects

---

## Future Improvements

Potential enhancements include:

- Dark/Light mode
- More interactive 3D scenes
- Additional page transitions
- Blog section
- Portfolio filtering
- Backend integration
- CMS support
- Performance optimization
- Accessibility improvements

---

## Author

Developed by **Nnamuchi Kizito Chinaecherem**

**Purpose:** Educational Assignment demonstrating modern frontend development techniques, website animations, and interactive 3D web experiences.

---

## License

This project is intended for educational and demonstration purposes.