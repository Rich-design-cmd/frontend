# Wirecar Website

A comprehensive website for showcasing wirecars, their history, and community discussions.

## 🚀 Quick Start

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env with your Supabase credentials
```

3. Set up Supabase database:
- Create project at supabase.com
- Run database/schema.sql in SQL Editor
- Create 'images' storage bucket

4. Run locally:
```bash
npm run dev
```

5. Deploy:
```bash
npm run build
vercel deploy
```

## 📦 Tech Stack

- HTML5, Tailwind CSS, JavaScript
- Vite (build tool)
- Supabase (PostgreSQL + Storage)
- Leaflet.js (maps)
- html5-qrcode (QR scanning)

## ✨ Features

- 🎥 Video background homepage
- 📸 Car gallery with filtering
- 🔍 QR code scanner
- 🗺️ Interactive event maps
- 📚 How-to manuals wiki
- 💬 Discussion forum
- 📧 Newsletter & forms

## 📄 License

© 2026 Wirecars. All rights reserved.