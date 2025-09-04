#!/bin/bash

# Create virtual environment for Python backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install Python dependencies
pip install -r backend/requirements.txt

# Create React frontend
npx create-react-app frontend --template typescript

# Install frontend dependencies
cd frontend
npm install @mui/material @emotion/react @emotion/styled
npm install @mui/icons-material
npm install react-router-dom
npm install axios
npm install react-dropzone
npm install plotly.js
npm install react-plotly.js
npm install @types/react-plotly.js

# Start the development servers
echo "Setup complete! To start the application:"
echo "1. Start the backend server:"
echo "   cd backend"
echo "   uvicorn main:app --reload"
echo "2. Start the frontend server:"
echo "   cd frontend"
echo "   npm start" 