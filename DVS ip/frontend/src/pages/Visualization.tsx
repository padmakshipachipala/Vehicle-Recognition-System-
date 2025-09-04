import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Grid,
  Alert,
} from '@mui/material';
import Plot from 'react-plotly.js';
import axios from 'axios';

interface Column {
  name: string;
  type: string;
}

interface VisualizationData {
  data: any[];
  columns: Column[];
}

const Visualization = () => {
  const [data, setData] = useState<VisualizationData | null>(null);
  const [chartType, setChartType] = useState('bar');
  const [xColumn, setXColumn] = useState('');
  const [yColumn, setYColumn] = useState('');
  const [colorColumn, setColorColumn] = useState('');
  const [title, setTitle] = useState('');
  const [plotData, setPlotData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('uploadedData');
    if (savedData) {
      setData(JSON.parse(savedData));
    }
  }, []);

  const handleVisualize = async () => {
    if (!data) return;

    try {
      const response = await axios.post('http://localhost:8000/visualize', {
        data: data.data,
        chart_type: chartType,
        x_column: xColumn,
        y_column: yColumn,
        color_column: colorColumn || undefined,
        title: title || undefined,
      });

      setPlotData(JSON.parse(response.data.plot));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during visualization');
    }
  };

  if (!data) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="info">
          Please upload data first to create visualizations.
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Visualization Settings
            </Typography>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Chart Type</InputLabel>
              <Select
                value={chartType}
                label="Chart Type"
                onChange={(e) => setChartType(e.target.value)}
              >
                <MenuItem value="bar">Bar Chart</MenuItem>
                <MenuItem value="line">Line Chart</MenuItem>
                <MenuItem value="scatter">Scatter Plot</MenuItem>
                <MenuItem value="pie">Pie Chart</MenuItem>
                <MenuItem value="heatmap">Heat Map</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>X Axis</InputLabel>
              <Select
                value={xColumn}
                label="X Axis"
                onChange={(e) => setXColumn(e.target.value)}
              >
                {data.columns.map((column) => (
                  <MenuItem key={column.name} value={column.name}>
                    {column.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {chartType !== 'pie' && (
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Y Axis</InputLabel>
                <Select
                  value={yColumn}
                  label="Y Axis"
                  onChange={(e) => setYColumn(e.target.value)}
                >
                  {data.columns.map((column) => (
                    <MenuItem key={column.name} value={column.name}>
                      {column.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Color By</InputLabel>
              <Select
                value={colorColumn}
                label="Color By"
                onChange={(e) => setColorColumn(e.target.value)}
              >
                <MenuItem value="">None</MenuItem>
                {data.columns.map((column) => (
                  <MenuItem key={column.name} value={column.name}>
                    {column.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Chart Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              sx={{ mb: 2 }}
            />

            <Button
              variant="contained"
              fullWidth
              onClick={handleVisualize}
              disabled={!xColumn || (!yColumn && chartType !== 'pie')}
            >
              Create Visualization
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2, minHeight: 500 }}>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            {plotData ? (
              <Plot
                data={plotData.data}
                layout={{
                  ...plotData.layout,
                  autosize: true,
                  margin: { l: 50, r: 50, t: 50, b: 50 },
                }}
                style={{ width: '100%', height: '100%' }}
                config={{ responsive: true }}
              />
            ) : (
              <Box
                sx={{
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Typography color="text.secondary">
                  Configure and create a visualization
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Visualization; 