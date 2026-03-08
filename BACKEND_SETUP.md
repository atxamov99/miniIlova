# Backend Setup Guide

## Prerequisites

- Node.js (v14+)
- MongoDB Account (MongoDB Atlas for cloud)

## Step 1: MongoDB Atlas Setup

1. **Create MongoDB Account**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up (free tier available)

2. **Create Cluster**
   - Create a new project
   - Build a database
   - Choose FREE tier (M0)
   - Select a region
   - Create cluster (takes a few minutes)

3. **Get Connection String**
   - Go to "Connect"
   - Choose "Connect your application"
   - Select Node.js driver
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster...`)

## Step 2: Backend Setup

### 1. Create `.env` file
Copy `.env.example` to `.env`:
```bash
cd backend
cp .env.example .env
```

### 2. Update `.env` with MongoDB Connection
Open `backend/.env` and replace:
- `username` - your MongoDB user
- `password` - your MongoDB password
- `cluster` - your cluster name

```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/savdo-daftari?retryWrites=true&w=majority
PORT=5000
```

### 3. Install Dependencies
```bash
cd backend
npm install
```

### 4. (Optional) Migrate Existing Data
If you have JSON data from before:
```bash
npm run migrate
```

## Running the Application

### Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend:
```bash
npm run dev
```

## Features

✅ **MongoDB Atlas** - Cloud database with free tier
✅ **Mongoose ODM** - Type-safe database operations
✅ **Data Persistence** - All data stored in cloud
✅ **Auto-migration** - Move data from JSON to MongoDB
✅ **Hot Reload** - `--watch` for development

## Troubleshooting

### "MongooseError: Cannot connect to MongoDB"
- Check MongoDB connection string in `.env`
- Ensure cluster is running
- Check IP whitelist in MongoDB Atlas (allow 0.0.0.0/0 for development)

### "Invalid connection string"
- Verify username and password don't contain special characters
- If special chars needed, URL encode them

### Port already in use
Change PORT in `.env`:
```
PORT=5001
```

## Project Structure
```
backend/
├── server.js           # Main Express server
├── models/
│   ├── Product.js      # Product schema
│   └── Sale.js         # Sale schema
├── scripts/
│   └── migrate.js      # Migration script
├── .env                # Environment variables (create from .env.example)
├── .env.example        # Template for .env
└── package.json        # Dependencies
```
