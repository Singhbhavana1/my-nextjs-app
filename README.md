# MyNextApp – Next.js Learning Project

A responsive Next.js application built using the **Pages Router**, demonstrating routing, reusable components, data fetching strategies, API routes, and client-side rendering.

## 🚀 Live Demo

**Vercel Deployment:**  
https://my-nextjs-app-one-brown.vercel.app/

## 🛠️ Technologies Used

- Next.js 16
- React.js
- JavaScript
- Tailwind CSS
- SWR
- REST APIs
- Git & GitHub
- Vercel

## 📌 Project Features

### Assignment 1: Getting Started & Routing

- Created a Next.js application using the Pages Router.
- Implemented file-based routing.
- Created Home, About, and Contact pages.
- Built reusable Header, Footer, and Layout components.
- Implemented active navigation links.
- Created a contact form with controlled inputs and submission feedback.
- Implemented a dynamic blog system.

**Blog Features:**
- Blog listing page.
- Dynamic blog detail pages using `[id].js`.
- `getStaticPaths()` for generating blog routes.
- `getStaticProps()` for fetching blog data at build time.
- Centralized blog data management.

### Assignment 2: Data Fetching & API Routes

#### 1. Products Page – Static Site Generation (SSG)

- Fetches product data from Fake Store API.
- Uses `getStaticProps()` to generate static pages.
- Displays product titles, prices, and images.
- Uses a responsive product grid.
- Implements Incremental Static Regeneration (ISR) with a 60-second revalidation period.

#### 2. Product Details – Server-Side Rendering (SSR)

- Implements dynamic product routes using `/products/[id]`.
- Uses `getServerSideProps()` to fetch product details at request time.
- Displays product title, description, category, price, and image.
- Handles unavailable products with a 404 response.

#### 3. Dashboard – Client-Side Rendering (CSR)

- Fetches posts from JSONPlaceholder API.
- Uses the SWR library for client-side data fetching.
- Displays a list of post titles.
- Automatically refreshes data every 10 seconds.
- Includes loading and error states.

#### 4. Custom API Route

- Created a custom API endpoint at `/api/hello`.
- Returns a JSON response:
  ```json
  {
    "message": "Hello from Next.js API Route!"
  }
  ```
- Fetches the custom API from the homepage and displays the response.

## 📂 Project Structure

```text
my-nextjs-app/
│
├── components/
│   ├── Header.js
│   ├── Footer.js
│   └── Layout.js
│
├── data/
│   └── blogs.js
│
├── pages/
│   ├── api/
│   │   └── hello.js
│   ├── blog/
│   │   ├── index.js
│   │   └── [id].js
│   ├── products/
│   │   ├── index.js
│   │   └── [id].js
│   ├── _app.js
│   ├── index.js
│   ├── about.js
│   ├── contact.js
│   └── dashboard.js
│
├── styles/
│   └── globals.css
│
├── package.json
└── README.md
```

## 🔗 Application Routes

| Route | Description |
|---|---|
| `/` | Home page with custom API response |
| `/about` | About page |
| `/contact` | Contact form |
| `/blog` | Blog listing |
| `/blog/[id]` | Dynamic blog details |
| `/products` | Products page (SSG + ISR) |
| `/products/[id]` | Product details (SSR) |
| `/dashboard` | Dashboard (CSR with SWR) |
| `/api/hello` | Custom API endpoint |

## 📚 Next.js Concepts Practiced

| Concept | Implementation |
|---|---|
| File-Based Routing | Pages Router |
| Dynamic Routing | `[id].js` |
| Static Site Generation | `getStaticProps()` |
| Dynamic Static Routes | `getStaticPaths()` |
| Server-Side Rendering | `getServerSideProps()` |
| Incremental Static Regeneration | `revalidate: 60` |
| Client-Side Rendering | React Hooks + SWR |
| API Routes | `pages/api/hello.js` |
| Reusable Components | Header, Footer, Layout |
| Styling | Tailwind CSS |

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd my-nextjs-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

http://localhost:3000

## 🏗️ Production Build

To create an optimized production build:

```bash
npm run build
```

To run the production server:

```bash
npm start
```

## 🌐 Deployment

This project is deployed using **Vercel**.

Live URL: https://my-nextjs-app-one-brown.vercel.app/

---

**Project:** MyNextApp  
**Framework:** Next.js  
**Routing:** Pages Router  
**Deployment:** Vercel

Built as part of hands-on Next.js learning and assignment practice.