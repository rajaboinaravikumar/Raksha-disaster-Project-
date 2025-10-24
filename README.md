# Project RAKSHA 🚨

A comprehensive disaster management system built with React, TypeScript, Node.js, Express, and MongoDB.

## Features

### Frontend (React + TypeScript + Tailwind CSS)
- **Dashboard**: Real-time disaster alerts and user information
- **Resilience Score**: Track user's disaster preparedness level
- **Alert Cards**: Visual representation of alerts with severity-based styling
- **Responsive Design**: Works seamlessly on all devices
- **Modern UI**: Clean, professional interface with smooth animations

### Backend (Node.js + Express + MongoDB)
- **RESTful API**: Comprehensive endpoints for alerts and users
- **MongoDB Integration**: Robust data storage with Mongoose ODM
- **GeoJSON Support**: Location-based queries and mapping
- **Error Handling**: Comprehensive error handling and validation
- **TypeScript**: Type-safe backend development

## Quick Start

### 1. Environment Setup
```bash
# Copy environment variables
cp .env.example .env

# Edit .env file with your MongoDB URI
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Servers
```bash
# Option 1: Run both frontend and backend
npm run dev:full

# Option 2: Run separately
# Terminal 1 - Backend
npm run server:dev

# Terminal 2 - Frontend  
npm run dev
```

### 4. Production Build
```bash
# Build frontend
npm run build

# Run production server
npm start
```

## Environment Variables

Create a `.env` file with the following variables:

```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/raksha

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend API Configuration
VITE_API_BASE_URL=http://localhost:5000
```

## API Endpoints

### Alerts
- `GET /api/alerts` - Get all alerts with pagination
- `GET /api/alerts/region/:region` - Get alerts by region
- `GET /api/alerts/high-severity` - Get high severity alerts
- `GET /api/alerts/stats` - Get alert statistics
- `POST /api/alerts` - Create new alert

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

## Project Structure

```
project-raksha/
├── server/                 # Backend code
│   ├── models/            # Mongoose models
│   ├── controllers/       # Route controllers
│   ├── routes/            # Express routes
│   └── server.ts          # Main server file
├── src/                   # Frontend code
│   ├── components/        # React components
│   ├── services/          # API services
│   └── App.tsx           # Main app component
├── public/               # Static assets
└── package.json         # Dependencies
```

## Key Components

### ResilienceScore
Displays user's disaster preparedness score with visual indicators and progress tracking.

### AlertCard  
Shows individual disaster alerts with severity-based color coding and comprehensive information.

### Dashboard
Main interface combining user profile, resilience score, and active alerts for their region.

## Technologies Used

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite
- **Backend**: Node.js, Express.js, TypeScript
- **Database**: MongoDB with Mongoose ODM
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Development**: ESLint, Nodemon, TSX

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

