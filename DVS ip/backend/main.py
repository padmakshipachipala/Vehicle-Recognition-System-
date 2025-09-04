from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import json
from typing import List, Dict, Any
import plotly.express as px
import plotly.graph_objects as go
from io import StringIO

app = FastAPI(title="Data Visualization API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        
        # Determine file type and read accordingly
        if file.filename.endswith('.csv'):
            df = pd.read_csv(StringIO(contents.decode('utf-8')))
        elif file.filename.endswith(('.xls', '.xlsx')):
            df = pd.read_excel(contents)
        else:
            raise HTTPException(status_code=400, detail="Unsupported file format")
        
        # Convert DataFrame to JSON
        data = df.to_dict(orient='records')
        columns = df.columns.tolist()
        
        return {
            "data": data,
            "columns": columns,
            "message": "File uploaded successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/visualize")
async def create_visualization(
    data: List[Dict[str, Any]],
    chart_type: str,
    x_column: str,
    y_column: str = None,
    color_column: str = None,
    title: str = None
):
    try:
        df = pd.DataFrame(data)
        
        if chart_type == "bar":
            fig = px.bar(df, x=x_column, y=y_column, color=color_column, title=title)
        elif chart_type == "line":
            fig = px.line(df, x=x_column, y=y_column, color=color_column, title=title)
        elif chart_type == "scatter":
            fig = px.scatter(df, x=x_column, y=y_column, color=color_column, title=title)
        elif chart_type == "pie":
            fig = px.pie(df, names=x_column, values=y_column, title=title)
        elif chart_type == "heatmap":
            pivot_table = pd.pivot_table(df, values=y_column, index=x_column, columns=color_column)
            fig = px.imshow(pivot_table, title=title)
        else:
            raise HTTPException(status_code=400, detail="Unsupported chart type")
        
        return {"plot": fig.to_json()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/filter")
async def filter_data(
    data: List[Dict[str, Any]],
    column: str,
    operator: str,
    value: Any
):
    try:
        df = pd.DataFrame(data)
        
        if operator == "equals":
            filtered_df = df[df[column] == value]
        elif operator == "greater_than":
            filtered_df = df[df[column] > value]
        elif operator == "less_than":
            filtered_df = df[df[column] < value]
        elif operator == "contains":
            filtered_df = df[df[column].str.contains(str(value), na=False)]
        else:
            raise HTTPException(status_code=400, detail="Unsupported operator")
        
        return {"data": filtered_df.to_dict(orient='records')}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/sort")
async def sort_data(
    data: List[Dict[str, Any]],
    column: str,
    ascending: bool = True
):
    try:
        df = pd.DataFrame(data)
        sorted_df = df.sort_values(by=column, ascending=ascending)
        return {"data": sorted_df.to_dict(orient='records')}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000) 