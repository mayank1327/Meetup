// src/components/LandingPage.js
import React from 'react';
import { AppBar, Toolbar, Typography, Button, Container,Grid ,Box } from '@mui/material';

const LandingPage = () => {
  return (
    <div style={{ height: '100vh'}}>
      {/* Navbar */}
      <AppBar position="static" style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}>
        <Toolbar>
          <Typography variant="h6" style={{ flexGrow: 1 }}>
            Meetup
          </Typography>
          <Button color="inherit">Join as Guest</Button>
          <Button color="inherit" href='/auth'>Register</Button>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="md" style={{ height: '100vh' }}>
        <Grid container spacing={5} alignItems="center" style={{ height: '100%' }}>
          <Grid item xs={12} md={10}>
            <Typography variant="h3" component="h1" gutterBottom style={{ color: 'rgba(0, 0, 0, 0.7)' }}>
              Connect and Collaborate Seamlessly
            </Typography>
            <Typography variant="h6" style={{ color: 'rgba(0, 0, 0, 0.4)', marginBottom: '20px' }}>
              Experience high-quality video calls and real-time chat with Meetup, your ultimate collaboration platform.
            </Typography>
            <Button variant="contained" color="primary" href="/auth">
              Get Started
            </Button>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="/path/to/your/side-image.jpg"
              alt="Collaboration"
              style={{
                maxWidth: '100%',
                borderRadius: '10px',
              }}
            />
          </Grid>
        </Grid>
      </Container>
    </div>
  );
};

export default LandingPage;
