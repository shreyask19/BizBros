#!/bin/bash

echo "Setting up CredX Backend..."

# Install dependencies
echo "Installing dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    cp .env.example .env
    echo "Created .env file from template. Please update it with your actual credentials."
fi

# Create uploads directory
mkdir -p uploads

echo "Setup complete!"
echo "Next steps:"
echo "1. Update .env file with your database credentials"
echo "2. Run: npm run migrate (to create database tables)"
echo "3. Run: npm run dev (to start development server)"