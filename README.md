# NEXORA — 3D Interactive Developer Portfolio

A clean, zero-dependency, ready-to-run 3D interactive developer portfolio for **Amanuel (Software Engineering Student)** designed to run directly in **Visual Studio Code** on `http://localhost:3000`.

## Quick Start in VS Code

1. **Extract** this ZIP file and open the `nexora-portfolio` folder in **VS Code** (`File -> Open Folder`).
2. Open the integrated terminal (`Ctrl + \`` or `Terminal -> New Terminal`).
3. Start the server on `localhost:3000`:

```bash
npm run dev
```

*(You can also simply press **F5** in VS Code thanks to the included `.vscode/launch.json`, or run `node server.js` directly — no heavy `npm install` required!)*

4. Open your browser to: **http://localhost:3000**

## Included Features

- **Interactive 3D Background (`public/js/three-scene.js`)**: Three.js particle galaxy, wireframe geometric core, mouse parallax, scroll depth, Warp Pulse button, and automatic Canvas 2D fallback.
- **Three-Column Responsive Layout**: Sidebar navigation with scroll-spy, main showcase content, and live telemetry/clock widgets panel.
- **Dark & Light Themes**: Full CSS variable design system persisted in `localStorage`.
- **Projects Showcase (`public/js/data.js`)**: Includes **SEMANTA**, **WordNest Dictionary**, **MAMA-LINK**, **Student Management System**, **AI Assistant**, and **NIKE Shoes Market**, with category filters and interactive preview modals.
- **Working Local Contact API (`server.js`)**: Submitting the contact form posts to `POST /api/contact` and saves submissions to `contact-messages.json`.

## Project Structure

```text
nexora-portfolio/
├── .vscode/
│   ├── launch.json        # Press F5 in VS Code to launch localhost:3000
│   └── extensions.json    # Recommended extensions
├── public/
│   ├── index.html         # Main HTML layout
│   ├── manifest.json      # Web app manifest
│   ├── css/
│   │   ├── styles.css     # Core design system & responsive grid
│   │   └── animations.css # Keyframes & transitions
│   └── js/
│       ├── data.js        # Projects, skills, journey data
│       ├── three-scene.js # Three.js WebGL interactive scene
│       └── app.js         # UI logic, filters, modal, theme, form API
├── server.js              # Local Node.js server (http://localhost:3000)
├── package.json           # npm run dev / npm start scripts
├── .env.example           # Port configuration
└── README.md              # Setup instructions
```
