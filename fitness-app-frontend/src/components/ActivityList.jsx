// Use the standard 'Grid' instead of 'Grid2'
import { Card, CardContent, Grid, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { getActivities } from '../services/api';

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  const fetchActivities = async () => {
    try {
      const response = await getActivities();
      setActivities(response.data || []);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    // 'container' defines the parent grid
    <Grid container spacing={3} sx={{ p: 2 }}>
      {activities.map((activity) => (
        // 'item' defines the child grid cell
        // xs={12} means full width on mobile
        // md={4} means 3 cards per row on desktop
        <Grid item key={activity.id} xs={12} sm={6} md={4}>
          <Card 
            sx={{ cursor: 'pointer', height: '100%' }}
            onClick={() => navigate(`/activities/${activity.id}`)}
          >
            <CardContent>
              <Typography variant="h6" color="primary">{activity.type}</Typography>
              <Typography variant="body2">Duration: {activity.duration}m</Typography>
              <Typography variant="body2">Calories: {activity.caloriesBurned}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default ActivityList;