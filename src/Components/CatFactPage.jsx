import React, { useState } from 'react';
import axios from 'axios';
import { Button, Container, Typography, Box, Paper } from '@mui/material';

function CatFactPage() {
  const [catFact, setCatFact] = useState('');

  const fetchCatFact = async () => {
    try {
      const response = await axios.get('https://catfact.ninja/fact');
      setCatFact(response.data.fact);
    } catch (error) {
      console.error('Error fetching cat fact:', error);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '70vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Paper
          elevation={4}
          sx={{
            padding: 4,
            textAlign: 'center',
            borderRadius: 3
          }}
        >
          <Typography variant="h4" gutterBottom>
            Welcome to the Cat Fact Page!
          </Typography>

          <Typography variant="body1" gutterBottom sx={{ marginBottom: 3 }}>
            Get ready to learn some interesting cat facts.
          </Typography>

          <Button
            onClick={fetchCatFact}
            variant="contained"
            color="primary"
            sx={{ paddingX: 4, paddingY: 1 }}
          >
            Get Cat Fact
          </Button>

          {catFact && (
            <Typography
              variant="body2"
              sx={{
                marginTop: 3,
                padding: 2,
                backgroundColor: '#f5f5f5',
                borderRadius: 2
              }}
            >
              Cat Fact: {catFact}
            </Typography>
          )}
        </Paper>
      </Box>
    </Container>
  );
}

export default CatFactPage;