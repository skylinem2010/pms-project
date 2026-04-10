# Hotel Property Management System (PMS)

A comprehensive Property Management System for hotels built with Next.js, TypeScript, Tailwind CSS, and Prisma.

## Features

### 1. Reservation Engine
- Direct booking engine with real-time room availability
- Calendar/Grid view for room status visualization
- Seasonal and dynamic rate management
- Group booking and waitlist management

### 2. Front Desk Operations
- Guest check-in/check-out with registration cards
- Guest profile management with CRM features
- Room moves and upgrades
- Folio management with split billing
- Key card integration

### 3. Housekeeping & Maintenance
- Real-time room status tracking
- Housekeeping task assignment
- Lost & found management
- Maintenance request system

### 4. Revenue & Distribution
- Channel manager API integration (Agoda, Booking.com, etc.)
- Dynamic pricing based on occupancy
- Add-on services management

### 5. Cashiering & Finance
- Multiple payment gateway support
- Night audit automation
- Invoice and tax management
- POS integration

### 6. Reporting & Analytics
- Occupancy reports
- RevPAR and ADR calculations
- Daily flash reports
- Business source analysis

### 7. Administration & Security
- Role-based access control
- Activity logging and audit trails
- Multi-property support

## Tech Stack

- **Frontend**: Next.js 16, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes
- **Database**: SQLite (development), PostgreSQL (production)
- **ORM**: Prisma
- **Authentication**: NextAuth.js

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the database:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The system uses a comprehensive database schema designed for hotel operations. Key models include:

- Companies & Properties (multi-property support)
- Users, Roles & Permissions (RBAC)
- Rooms, RoomTypes & Rates
- Reservations, Guests & Groups
- Folios, Payments & Invoices
- Housekeeping tasks & Maintenance
- Channel managers & Dynamic pricing

## API Routes

The application provides RESTful API endpoints for all PMS operations:

- `/api/reservations` - Reservation management
- `/api/rooms` - Room operations
- `/api/guests` - Guest profiles
- `/api/folios` - Billing management
- `/api/reports` - Analytics and reporting

## Deployment

The application can be deployed to Vercel, Netlify, or any Node.js hosting platform.

For production, update the database URL in `.env` to point to PostgreSQL.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.
