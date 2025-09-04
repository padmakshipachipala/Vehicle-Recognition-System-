# Data Visualization Software

A powerful and user-friendly data visualization platform that allows users to upload, process, and analyze datasets from various sources.

## Features

- Support for multiple data sources (CSV, Excel, SQL, API)
- Interactive visualizations:
  - Bar charts
  - Line graphs
  - Scatter plots
  - Heat maps
  - Pie charts
  - Geographical maps
- Real-time data filtering and sorting
- Customizable chart designs
- Responsive and modern UI

## Tech Stack

- Frontend: React with TypeScript
- Backend: Python FastAPI
- Data Processing: Pandas
- Visualization: Plotly
- Database: SQLite (for storing user preferences and metadata)

## Setup Instructions

### Backend Setup

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the backend server:
```bash
uvicorn backend.main:app --reload
```

### Frontend Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Run the development server:
```bash
npm start
```

## Project Structure

```
.
├── backend/
│   ├── main.py
│   ├── data_processor.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.tsx
│   └── package.json
└── README.md
``` 