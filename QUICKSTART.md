# 🚀 Quick Start Guide

Get Telerus up and running in 3 simple steps!

## Step 1: Run Setup Script

```bash
./setup.sh
```

This will:
- Create your `.env` configuration file
- Install all dependencies for both server and client

## Step 2: Start the Application

```bash
npm run dev
```

This starts both the backend API and React frontend.

## Step 3: Open Your Browser

Navigate to: **http://localhost:3000**

## What You'll See

1. **Date Range Picker**: Select start and end dates (defaults to 2024-01-01 to 2024-12-31)
2. **Search Button**: Click to analyze customer data
3. **Top 10 Customers**: View the most valuable customers with:
   - Medal badges for top 3 (🥇🥈🥉)
   - Total order value in USD
   - Number of orders
   - Full address details

## Example Usage

Try these date ranges to see different results:

- **Full Year**: `2024-01-01` to `2024-12-31`
- **First Quarter**: `2024-01-01` to `2024-03-31`
- **Summer**: `2024-06-01` to `2024-08-31`
- **Holiday Season**: `2024-11-01` to `2024-12-31`

## Need Help?

See the full [README.md](README.md) for detailed documentation.

## Manual Setup (if setup.sh doesn't work)

### 1. Create .env file:

```bash
cat > .env << 'EOF'
PORT=5000
NODE_ENV=development
NUM_CUSTOMERS=1000
NUM_ORDERS=10000
MIN_ORDER_TOTAL=1.00
MAX_ORDER_TOTAL=999.00
START_DATE=2024-01-01
END_DATE=2024-12-31
EOF
```

### 2. Install dependencies:

```bash
npm install
cd client && npm install && cd ..
```

### 3. Start the app:

```bash
npm run dev
```

---

**Happy analyzing! 📊**

