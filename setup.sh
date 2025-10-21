#!/bin/bash

# Telerus Setup Script
echo "🚀 Setting up Telerus Customer Analytics Platform..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v14 or higher."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cat > .env << EOF
# Server Configuration
PORT=5000
NODE_ENV=development

# Data Generation Configuration
NUM_CUSTOMERS=1000
NUM_ORDERS=10000

# Order Configuration
MIN_ORDER_TOTAL=1.00
MAX_ORDER_TOTAL=999.00

# Date Range (for synthetic data generation)
START_DATE=2024-01-01
END_DATE=2024-12-31
EOF
    echo "✅ .env file created"
else
    echo "✅ .env file already exists"
fi
echo ""

# Install root dependencies
echo "📦 Installing server dependencies..."
npm install
echo ""

# Install client dependencies
echo "📦 Installing client dependencies..."
cd client
npm install
cd ..
echo ""

echo "✨ Setup complete!"
echo ""
echo "To start the application:"
echo "  npm run dev    - Start both server and client in development mode"
echo ""
echo "The app will be available at:"
echo "  Frontend: http://localhost:3000"
echo "  Backend:  http://localhost:5000"
echo ""

