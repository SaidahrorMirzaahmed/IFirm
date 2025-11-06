# IFirmTiger Frontend

A modern TypeScript frontend application for managing orders with AI-powered chat assistant, built with Vite.

## Features

- 📊 **Orders Management**: View and navigate through paginated orders with smart status badges
- 🤖 **AI Chat Assistant**: Integrated Expy Experience for intelligent order queries and support
- 🎨 **Modern UI**: Beautiful gradient backgrounds, smooth animations, and glassmorphism effects
- 🌓 **Dark/Light Mode**: Automatic theme switching based on system preferences
- ⚡ **Fast**: Built with Vite for lightning-fast development and builds
- 🔒 **Type-Safe**: Written in TypeScript with strict mode enabled
- ✨ **Enhanced UX**: Loading spinners, status badges, hover effects, and smooth transitions
- 📱 **Fully Responsive**: Split view on desktop, stacked layout on mobile

## Tech Stack

- **Vite 7.1.7** - Build tool and dev server
- **TypeScript 5.9.3** - Type-safe JavaScript
- **ES2022** - Modern JavaScript features
- **@wk/fab-expy-sdk** - AI chat integration
- **Native Fetch API** - For backend communication

## Project Structure

```
IFirmTiger/
├── src/
│   ├── components/
│   │   ├── OrdersTable.ts      # Orders table component with pagination
│   │   └── ExpyChat.ts         # AI chat assistant component
│   ├── models/
│   │   └── Order.ts            # TypeScript interfaces for Order and PagedResult
│   ├── services/
│   │   └── api.ts              # API service for backend communication
│   ├── config.ts               # Application configuration
│   ├── main.ts                 # Application entry point
│   └── style.css               # Global styles with chat layout
├── public/                     # Static assets
├── index.html                  # HTML entry point
├── INTEGRATION_GUIDE.md        # Expy integration documentation
└── package.json                # Dependencies and scripts
```

## Backend API

The application connects to a .NET backend API at:
```
https://localhost:7117
```

You can configure this in an `.env` file:
```bash
VITE_API_BASE_URL=https://localhost:7117
```

### API Endpoints

**GET** `/api/Orders` - Retrieve paginated orders
**ALL** `/expy-api-proxy/*` - AI chat assistant proxy (secured backend route)

**Query Parameters:**
- `page` (number): Current page number (default: 1)
- `pageSize` (number): Items per page (default: 10)

**Response Structure:**
```typescript
{
  data: Order[];           // Array of order objects
  page: number;            // Current page
  pageSize: number;        // Items per page
  totalCount: number;      // Total number of orders
  totalPages: number;      // Total number of pages
  hasNextPage: boolean;    // Whether next page exists
  hasPreviousPage: boolean;// Whether previous page exists
}
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `https://localhost:7117`

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd IFirmTiger
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is busy).

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Features in Detail

### Modern Design System
- **Color Palette**: Custom CSS variables with primary (Indigo), secondary (Cyan), success (Green), warning (Amber), danger (Red), and info (Blue) colors
- **Typography**: Inter font family for crisp, modern text rendering
- **Gradient Backgrounds**: Dynamic gradients that adapt to light/dark modes
- **Glassmorphism**: Backdrop blur effects and translucent surfaces
- **Shadows & Elevation**: Multi-level shadow system for depth perception
- **Animations**: Smooth fade-in, hover, and button shimmer effects

### Orders Table
- Displays orders in a beautifully styled responsive table
- **Status Badges**: Color-coded status indicators (Pending, Completed, Cancelled, Processing)
- Automatic data formatting:
  - Dates displayed in localized format
  - Currency values with proper formatting
  - Status values with visual badges
- Dynamic column generation based on data structure
- Smooth hover effects with subtle transforms
- Sticky header for easy navigation
- Custom scrollbar styling

### Pagination
- Gradient button styling with hover animations
- Arrow indicators (← Previous / Next →)
- Current page indicator with enhanced typography
- Total count display with visual stats cards
- Disabled state styling for boundary pages
- Shimmer effect on button hover

### Loading States
- **Animated Spinner**: Rotating loading indicator
- Centered layout with descriptive text
- Smooth transitions when data loads

### Error Handling
- Styled error containers with visual hierarchy
- Error messages with retry button
- Color-coded error states
- User-friendly error display

### Responsive Design
- Mobile-first approach
- Breakpoint at 768px for tablets and mobile
- Adaptive table scrolling
- Flexible stats cards
- Stack layout for small screens

## Configuration

### API URL

To change the backend API URL, edit `src/services/api.ts`:

```typescript
const API_BASE_URL = 'https://localhost:7117/api';
```

### Page Size

To change the default page size, modify the `OrdersTable` constructor in `src/components/OrdersTable.ts`:

```typescript
private pageSize: number = 10; // Change this value
```

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2022 support required
- No Internet Explorer support

## Development

### TypeScript Configuration

The project uses strict TypeScript settings:
- Strict mode enabled
- No unused locals/parameters
- Comprehensive linting rules

### Code Style

- ES Modules
- Async/await for asynchronous operations
- Class-based components
- Type-safe with interfaces

## Troubleshooting

### CORS Issues

If you encounter CORS errors, ensure your backend API is configured to allow requests from `http://localhost:5173`.

### HTTPS Certificate Warnings

Since the backend uses `https://localhost:7117`, you may need to:
1. Accept the self-signed certificate in your browser
2. Or configure your backend to use HTTP during development

### Connection Refused

Make sure your backend API is running before starting the frontend application.

## License

[Your License Here]

## Contributing

[Contributing Guidelines Here]

