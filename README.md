# AURELIA RESIDENCES

### Where Architecture Meets Extraordinary Living

Aurelia Residences is an interactive 3D real-estate website concept for a fictional luxury residential development in Hyderabad, India.

The application lets visitors explore a 3D residential township, select floors, browse apartment availability, view illustrative floor layouts, experience 360° room tours, explore amenities and request a private property viewing.

## Features

- Interactive 3D twin-tower residential visualization.
- Orbit and zoom controls for exploring the building.
- Day, sunset and night lighting modes.
- 18-floor selector with apartment selection.
- Apartment details including configuration, area, bedrooms, bathrooms, balconies and availability.
- Illustrative apartment floor layouts.
- 360° virtual tours of the living room and master bedroom.
- Amenities and apartment interior showcase.
- Responsive interface for desktop and mobile.
- Private viewing enquiry form with email notifications.

## Technology Stack

**Frontend**
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Three.js
- React Three Fiber
- React Three Drei
- Photo Sphere Viewer

**Backend**
- Bun
- Elysia
- Nodemailer
- Gmail SMTP

## Project Structure

```text
AURELIA-RESIDENCES/
├── frontend/
│   ├── app/
│   │   ├── components/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── public/
│   │   └── panoramas/
│   ├── package.json
│   └── .env.local.example
│
├── backend/
│   ├── index.ts
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the project:

- [Bun](https://bun.sh/)
- [Node.js](https://nodejs.org/) (recommended for the Next.js development environment)
- Gmail account with an App Password for email notifications.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/VyshnaviChinthalapati/AURELIA-RESIDENCES.git
cd AURELIA-RESIDENCES
```

### 2. Setup the frontend

```bash
cd frontend
bun install
```

Create a `.env.local` file using `.env.local.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Start the frontend:

```bash
bun run dev
```

Frontend runs at:

`http://localhost:3000`

### 3. Setup the backend

Open another terminal:

```bash
cd backend
bun install
```

Create a `.env` file using `.env.example`:

```env
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-gmail-app-password
FRONTEND_URL=http://localhost:3000
```

Configure `SMTP_USER` with your Gmail address and `SMTP_PASS` with a Gmail App Password.

Start the backend:

```bash
bun run index.ts
```

Backend runs at:

`http://localhost:3001`

Health check:

`http://localhost:3001/api/health`

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL used by the frontend |
| `SMTP_USER` | Gmail address used to send viewing enquiries |
| `SMTP_PASS` | Gmail App Password |
| `FRONTEND_URL` | Frontend origin allowed by backend CORS |

Never commit `.env`, `.env.local`, or actual credentials to GitHub.

## Email Enquiry Flow

1. A visitor fills in the private viewing form.
2. The frontend sends the enquiry to the Elysia backend.
3. The backend validates the submitted fields.
4. Nodemailer sends an email notification through Gmail SMTP.
5. The visitor receives a success or error message.

## Deployment

**Frontend:** Deploy the `frontend` directory using [Vercel](https://vercel.com/).

Set the production environment variable:

`NEXT_PUBLIC_API_URL=https://YOUR_BACKEND_URL`

**Backend:** Deploy the `backend` directory using a Bun-compatible hosting provider such as [Railway](https://railway.com/) or [Render](https://render.com/).

Configure these backend environment variables in the hosting provider:

- `SMTP_USER`
- `SMTP_PASS`
- `FRONTEND_URL` (your deployed Vercel website URL)

Update the backend CORS configuration to allow the deployed frontend origin. Do not use localhost as the production frontend URL.

## Assets and Credits

- 360° panorama assets: [Poly Haven](https://polyhaven.com/) — see the individual asset pages for source and license information.
- Apartment interior showcase images are used as visual references from external residential project websites. They are not actual Aurelia Residences photographs.
- The 3D residential township visualization and apartment layouts are illustrative project representations.

Please retain applicable asset credits and license information when redistributing the project.

## Disclaimer

Aurelia Residences is a fictional real-estate project developed for demonstration and internship assignment purposes. Property details, apartment inventory, availability and visualizations are illustrative and do not represent an actual property listing.

---

**AURELIA RESIDENCES**  
*Where Architecture Meets Extraordinary Living.*
