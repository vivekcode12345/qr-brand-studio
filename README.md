# QR Brand Studio

A modern React + Vite QR Code generator with live customization, default logo support, custom logo upload, and one-click PNG download.

## Live Demo

- [Open Live Demo](https://your-live-demo-url.vercel.app)


## Screenshots

### Desktop UI

![Desktop UI](./public/screenshots/desktop-ui.png)

### Generated QR Sample

![Generated QR](./public/screenshots/qr-sample.png)

## Features

- Live QR generation from text/URL
- Error correction level selector (L, M, Q, H)
- Foreground and background color controls
- Multiple QR styles (square, dots, fluid)
- Eye roundness slider
- Default center logo (`/favicon.svg`)
- Optional custom logo upload
- One-click QR download as PNG
- Responsive polished UI

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- react-qrcode-logo

## Getting Started

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173` (or next available port).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```text
.
├── public/
│   ├── favicon.svg
│   └── screenshots/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── postcss.config.js
├── vite.config.js
└── package.json
```

After deploying, update the Live Demo link in this README.

## License

This project is open source and available under the MIT License.
