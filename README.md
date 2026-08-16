# Laundry Line Roma

A modern, premium laundry service website for tourists in Rome. Built with Next.js 13, featuring a beautiful responsive design, multi-language support, and seamless booking experience.

## 🌟 Features

- **Responsive Design**: Fully responsive layout optimized for all devices
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Multi-language Support**: Internationalization (i18n) with language switcher
- **Booking System**: Easy-to-use booking form with date picker
- **Smooth Animations**: Beautiful animations using Framer Motion and GSAP
- **Modern UI**: Built with Radix UI components and Tailwind CSS
- **Email Notifications**: Email integration
- **SEO Optimized**: Proper meta tags, sitemap, and robots.txt
- **Type Safety**: Full TypeScript implementation
- **Progressive Loading**: Elegant page loader with scroll progress indicator

## 🛠 Tech Stack

### Core
- **Next.js 13.5.1** - React framework with App Router
- **React 18.2.0** - UI library
- **TypeScript 5.2.2** - Type safety

### Styling & UI
- **Tailwind CSS 3.3.3** - Utility-first CSS framework
- **Radix UI** - Unstyled, accessible UI components
- **Framer Motion 12.42.2** - Production-ready motion library
- **GSAP 3.15.0** - Professional-grade animation
- **Lucide React** - Beautiful icon library
- **class-variance-authority** - Component variant management

### Forms & Inputs
- **React Hook Form** - Performant form library
- **Flatpickr** - Date time picker
- **Input OTP** - One-time password input

### Internationalization
- **i18next** - Internationalization framework
- **react-i18next** - React integration for i18next


## 📋 Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd LaundryLineRoma
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory and add the following variables:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
RESEND_API_KEY=your_resend_api_key
TO_EMAIL=your_email@example.com
FROM_EMAIL=noreply@your-domain.com
```

You can use the `.env.example` file as a template:

```bash
cp .env.example .env
```

### 4. Run the development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## 📁 Project Structure

```
LaundryLineRoma/
├── app/                    # Next.js App Router
│   ├── actions/           # Server actions
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── common/           # Shared components
│   ├── layout/           # Layout components
│   ├── sections/         # Page sections
│   └── ui/               # UI components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── data/                 # Static data
├── emails/               # Email templates
├── types/                # TypeScript types
└── public/               # Static assets
```

## 🔧 Configuration

### Email Setup

Configure the email addresses in your `.env` file:
- `TO_EMAIL` - Destination email for bookings
- `FROM_EMAIL` - Sender email address

### Internationalization

Add new languages in the `lib/i18n.ts` configuration file. Translation files are located in the `data/` directory.

## 📧 Contact

For support or inquiries, please contact [info@laundrylineroma.com](mailto:info@laundrylineroma.com)

---

Built with ❤️ for tourists visiting Rome
