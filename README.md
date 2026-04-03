# Elementum React Landing Page

A fully pixel-perfect, responsive React application built from the provided Figma design. This project has been structured using modern React practices and includes a fully functional multi-stage Docker setup.

## 🚀 Tech Stack

- **Framework:** React 18 + Vite (for lightning-fast HMR and optimized builds)
- **Styling:** Custom CSS with CSS Variables (Design Tokens based on Figma)
- **Animations:** CSS Keyframes & Intersection Observer API for smooth scrolling entrance animations
- **DevOps:** Docker & Docker Compose (Multi-stage build with Nginx)

## 📁 Project Structure

```
├── public/              # Static public assets
├── src/
│   ├── assets/          # Local images and fonts
│   ├── components/      # Reusable UI components
│   │   ├── Header       # Responsive sticky header
│   │   ├── Hero         # Overlapping image banner
│   │   ├── SectionOffer # Services list list
│   │   ├── SectionTomorrow # Split content layout
│   │   ├── Testimonials # Review card with floating avatars
│   │   ├── Newsletter   # Subscription form
│   │   └── Footer       # Site navigation and info
│   ├── hooks/           # Custom React hooks (e.g., useInView)
│   ├── App.jsx          # Main application structure
│   ├── index.css        # Global design system & theme tokens
│   └── main.jsx         # React application entry point
├── Dockerfile           # Multi-stage Docker deployment config
├── docker-compose.yml   # Docker compose configuration
├── nginx.conf           # Custom Nginx config for optimized routing
└── vite.config.js       # Vite bundler parameters
```

## 🐳 How to Run with Docker (Mandatory DevOps Requirement)

The app is containerized using a multi-stage Docker build. Stage 1 utilizes Node to build the application, and Stage 2 serves the minimized static output using Nginx.

### Prerequisites
- Ensure you have Docker and docker-compose installed on your machine.

### Run the Application

1. Open a terminal in the root of the project.
2. Run the following command:

```bash
docker-compose up --build
```

3. Open your browser and navigate to: **[http://localhost:8080](http://localhost:8080)**

*Note: The `docker-compose.yml` maps port 8080 on your host machine to port 80 inside the container.*

## 💻 How to Run Locally (Without Docker)

If you prefer to run the app using Node.js for development:

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to: **http://localhost:5173**

## ✨ Key Features & Highlights

- **Pixel-Perfect Implementation:** Accurately matches the provided Figma design's typography, colors, padding, and layout.
- **Mobile First Approach:** Full responsiveness built in plain CSS without relying heavily on bloated frameworks. Ensures components scale properly on iPhones and iPads.
- **Scroll Animations:** An organic fade-in effect is applied automatically when sections scroll into view.
- **Component Modularity:** Clean, readable, well-commented code divided into functional directories.
- **Performance Optimized:** Nginx gzip compression is enabled, and images are loaded efficiently.
---

## 🐳 Production Docker Deployment

This project includes a fully integrated DevOps configuration to deploy the application instantly in a production-ready environment via Docker. It utilizes a **multi-stage build**:
1. Stage 1 (`Node.js`) perfectly handles building and minifying the Vite asset footprint.
2. Stage 2 (`Nginx` Alpine) handles heavily caching and delivering the static `.html`, `.js`, and `.css` payloads blazing fast with gzip compression.

### Prerequisites

You must have the following installed on your machine to use the deploy tools:
- **Docker**
- **Docker Compose**

### How to Run via Docker

The production server builds automatically. Run the following command in the root project directory:

```bash
docker-compose up --build -d
```
*(The `-d` flag runs the container cleanly in the background terminal)*

Once the container finishes building the sub-layers, open your browser and navigate to the mapped port:

👉 **http://localhost:8080**

### Teardown Server

To cleanly halt and remove the web container infrastructure, run:

```bash
docker-compose down
```
