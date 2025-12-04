# Monterra - Unified Critical Minerals Marketplace

This is a unified React + TypeScript + Vite project that consolidates three separate dashboard applications into a single codebase with route-based navigation.

## Project Structure

```
monterra/
├── src/
│   ├── components/
│   │   ├── ui/              # Shared UI components (shadcn/ui)
│   │   ├── admin/           # Admin dashboard specific components
│   │   ├── buyer/           # Buyer dashboard specific components
│   │   └── seller/          # Seller dashboard specific components
│   ├── pages/
│   │   ├── admin/           # Admin dashboard pages
│   │   ├── buyer/           # Buyer dashboard pages
│   │   ├── seller/          # Seller dashboard pages
│   │   └── NotFound.tsx     # 404 page
│   ├── hooks/               # Shared React hooks
│   ├── lib/                 # Utility functions
│   ├── assets/              # Static assets (images, etc.)
│   ├── integrations/        # Third-party integrations (Supabase, etc.)
│   ├── App.tsx              # Main app component with routing
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
├── public/                  # Public assets
├── package.json             # Dependencies
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── README.md                # This file
```

## Dashboards

### Admin Dashboard (`/admin`)
- KYC/AML management
- Listing validation
- Escrow monitoring
- Dispute resolution
- System metrics

### Buyer Dashboard (`/buyer`)
- Browse mineral listings
- View verification status
- Track trades
- Manage wallet

### Seller Dashboard (`/seller`)
- Manage listings
- Track active orders
- Monitor trades
- Wallet management
- KYC status

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:8080`

- Admin Dashboard: `http://localhost:8080/admin`
- Buyer Dashboard: `http://localhost:8080/buyer`
- Seller Dashboard: `http://localhost:8080/seller`

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI component library (Radix UI)
- **TanStack Query** - Data fetching
- **Recharts** - Data visualization

## Key Features

✅ **Unified Codebase** - Single project instead of three separate projects  
✅ **Shared Components** - Common UI components in one location  
✅ **Route-based Navigation** - Access different dashboards via routes  
✅ **Type-safe** - Full TypeScript support  
✅ **Modern UI** - Professional design with Tailwind CSS and Radix UI  
✅ **Responsive** - Works on all device sizes  

## Migration Notes

This project consolidates three previously separate projects:
- `monterra_Admin` → `/admin` route
- `monterra-buyer` → `/buyer` route  
- `monterra-seller-dashboard` → `/seller` route

All components have been reorganized into logical folders while maintaining their functionality.

## License

Private - All rights reserved

