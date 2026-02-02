# Whatbytes Frontend Assignment

A premium e-commerce platform built with Next.js, featuring a modern UI, advanced filtering, and a seamless shopping experience.

## 🚀 Live Deployment
**Live Demo:** [https://whatbytes-frontend-assignment-three.vercel.app/](https://whatbytes-frontend-assignment-three.vercel.app/) (Placeholder - Please update after deployment)

## ✨ Features

- **Home Page**:
  - Responsive product grid (3 columns desktop, 1 mobile).
  - Advanced filtering by Category and Price.
  - Real-time search functionality.
  - URL-synchronized filter state (shareable results).
- **Product Detail Page**:
  - Dynamic routing (`/product/[id]`).
  - High-quality image display.
  - Detailed product specifications and reviews.
  - Quantity selector and cart integration.
- **Cart System**:
  - Persistent cart using Zustand and localStorage.
  - Real-time item count badge.
  - Quantity controls and item removal.
  - Detailed price summary (Subtotal, Tax, Shipping).

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 📦 Getting Started

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ShreyashPatil530/Whatbytes-Frontend-Assignment.git
   cd Whatbytes-Frontend-Assignment
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

- `src/app`: Next.js App Router pages and layouts.
- `src/components`: Reusable UI components (Layout, Shop).
- `src/store`: Zustand state management (Cart).
- `src/data`: Mock product data.
- `src/styles`: Global CSS and Tailwind configuration.

## 📝 License
Distributed under the MIT License.
