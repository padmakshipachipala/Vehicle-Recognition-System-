import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  Card,
  CardContent,
  CardActions,
} from '@mui/material';
import {
  CloudUpload as UploadIcon,
  BarChart as ChartIcon,
  Description as DataIcon,
} from '@mui/icons-material';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Welcome to Data Visualization
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Upload your data and create beautiful, interactive visualizations with ease.
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <UploadIcon sx={{ fontSize: 40, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Upload Data
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Import your data from CSV or Excel files to get started with visualization.
              </Typography>
            </CardContent>
            <CardActions>
              <Button
                size="small"
                color="primary"
                onClick={() => navigate('/upload')}
              >
                Upload Now
              </Button>
            </CardActions>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <ChartIcon sx={{ fontSize: 40, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Create Visualizations
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Choose from various chart types and customize your visualizations.
              </Typography>
            </CardContent>
            <CardActions>
              <Button
                size="small"
                color="primary"
                onClick={() => navigate('/visualize')}
              >
                Start Visualizing
              </Button>
            </CardActions>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <DataIcon sx={{ fontSize: 40, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Data Management
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Filter, sort, and transform your data to create meaningful insights.
              </Typography>
            </CardContent>
            <CardActions>
              <Button
                size="small"
                color="primary"
                onClick={() => navigate('/visualize')}
              >
                Manage Data
              </Button>
            </CardActions>
          </Card>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3, mt: 4 }}>
        <Typography variant="h6" gutterBottom>
          Features
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="body1" component="div">
              • Support for CSV and Excel files
            </Typography>
            <Typography variant="body1" component="div">
              • Interactive charts and graphs
            </Typography>
            <Typography variant="body1" component="div">
              • Real-time data filtering
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body1" component="div">
              • Customizable chart designs
            </Typography>
            <Typography variant="body1" component="div">
              • Multiple visualization types
            </Typography>
            <Typography variant="body1" component="div">
              • Responsive and modern UI
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default Dashboard; 