## Product Management App
- A mini product management system built with Next.js, shadcn/ui, Tailwind CSS.

## Tech Stack
- Next.js (App Router)
- shadcn/ui + Tailwind CSS
- Tanstack Query (for state management and API handling)
- Yarn (package manager)
- zustand: for state management
- zod for form validation

## Prerequisites
- Node.js v22.16.0

## Installation
1. Clone the repo: 
    1. https://github.com/veangdev/product-management-app.git 
    2. cd product-management-app
   
2. Install dependencies:
    1. yarn install
3. Run the development server: 
    1. yarn dev
    2. Open http://localhost:3000 in your browser.

## Features
- View paginated list of products.
- Create new product.
- Edit existing product.
- Delete product.
- Responsive UI for medium and smaller screens.

## API
- Uses JSONPlaceholder ("https://dummyjson.com") as mock backend for CRUD.
- Pass this url on your .evn: NEXT_PUBLIC_API_BASE_URL

## CI/CD
- GitHub Actions workflow is included in `.github/workflows/ci.yml` for testing and building on push.

# Project Structure
PRODUCT-MANAGEMENT-APP/
├── .github/
│   └── workflows/
├── .next/
├── node_modules/
├── public/
├── src/
│   ├── app/
│   │   ├── products/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── products/
│   │   ├── ui/
│   │   ├── CustomCheckbox.tsx
│   │   ├── DatePicker.tsx
│   │   ├── EmptyData.tsx
│   │   ├── LoadingOverlay.tsx
│   │   └── ReactQueryProvider.tsx
│   │
│   ├── hooks/
│   │   └── userProducts.ts
│   │
│   ├── lib/
│   │   ├── api/
│   │   │   ├── api.ts
│   │   │   └── productApi.ts
│   │   ├── constants/
│   │   │   ├── product.ts
│   │   │   └── routes.ts
│   │   ├── stores/
│   │   │   └── productStore.ts
│   │   ├── types/
│   │   │   └── product.ts
│   │   ├── validation/
│   │   │   └── validations.ts
│   │   └── utils.ts
│   │
│   └── styles/
│       └── globals.css
│
├── .env
├── .gitignore
├── components.json
├── eslint.config.mjs
├── next.config.mjs           
├── tailwind.config.ts                 
├── tsconfig.json
├── package.json
├── yarn.lock                 
└── README.md 
