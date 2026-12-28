<div align="center">

# Mawtin Estates

**The public real estate website connected to Mawtin CRM**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-0B4F4A?style=for-the-badge)](https://mawtin-estates.vercel.app/)

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?logo=supabase&logoColor=white)

</div>

---

## Overview

Mawtin Estates lets visitors browse available properties, request a viewing, and contact the company without creating an account. It shares one database with [Mawtin CRM](https://github.com/Gradution-Project44/crm-system-for-real-estate), so every request reaches the company team directly.

## Features

- **Property browsing** with filters by type, price range, and bedrooms
- **Quick search** to jump to a property
- **Viewing requests** submitted from the property details page
- **Contact form** for general inquiries
- **Responsive design** for phones, tablets, and desktops

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/properties` | Property listings and filters |
| `/property/:id` | Property details and viewing request |
| `/about` | About the company |
| `/contact` | Contact form and company details |

## How It Works

```mermaid
flowchart LR
    V[Visitor] --> W[Website]
    W -->|Read properties| DB[(Supabase)]
    W -->|Viewing request / message| DB
    DB --> C[Mawtin CRM]
    C -->|Approve or reject viewings| DB
```

## Tech Stack

| Area | Technology |
|---|---|
| UI | React 19, TypeScript, Tailwind CSS 4 |
| Routing | React Router 7 |
| Data | Supabase (PostgreSQL, database functions) |
| Tooling | Vite, ESLint, Yarn |
| Hosting | Vercel |

## Project Structure

```
src/
├── api/          # Supabase calls
├── components/
│   ├── layout/   # Header, footer, page layout
│   ├── pages/    # Route pages
│   ├── shared/   # Reusable sections and cards
│   └── ui/       # Buttons, inputs, and form controls
├── hooks/        # Custom React hooks
├── interfaces/   # TypeScript types
├── lib/          # Helpers and Supabase client
├── router/       # App routes
└── validation/   # Form validation
```

## Getting Started

```bash
git clone https://github.com/Gradution-Project44/mawtin-real-estate-website.git
cd mawtin-real-estate-website
yarn install
yarn dev
```

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

## How It Was Built

This website was **generated with AI (Claude)** under the direction of [Bassem Essam](https://www.linkedin.com/in/bassem-elgayar-8ba2b41aa), who defined the pages, features, and visual identity and reviewed the design. A teammate completed the React build and database connection.

---

<div align="center">

Graduation project, Business Information Systems. All data is for demonstration only.

</div>
