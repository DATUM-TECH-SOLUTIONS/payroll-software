# Factory Payroll Application - Demo Setup

This project is a high-fidelity mockup built for factory owners. It demonstrates a complete payroll lifecycle managed by Admin and viewable by Employees.

## Deployment Instructions

### Frontend (React + Vite)
1. **Repository**: Push the `client/` directory to GitHub.
2. **Platform**: Link to [Vercel](https://vercel.com).
3. **Build Settings**:
   - Framework Preset: Vite
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `dist`

### Backend (Node.js + Express) - Roadmap
To move this from a mockup to a production app:
1. Initialize a Node.js project.
2. Setup PostgreSQL on a service like [Render](https://render.com) or [Neon](https://neon.tech).
3. Use the provided SQL schema to create tables.
4. Implement the REST API endpoints using Express and Prisma/Sequelize.

## Demo Credentials
- **Admin**: Enter `admin` in the employee code field on the Login page (Role: Admin).
- **Employee**: Enter `EMP001` (Role: Employee).

## Project Features
- **Hourly/Daily/Monthly Basis**: Distinct calculation logic for different worker types.
- **Biometric Ready**: UI designed to integrate with face-recognition systems.
- **Multi-Outlet Support**: Dashboard filtering by factory location.
- **Visual Analytics**: Interactive Recharts for payroll cost analysis.
