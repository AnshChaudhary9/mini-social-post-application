import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { useAuth } from '../context/AuthContext';
import AccountCircle from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import IconButton from '@mui/material/IconButton';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <AppBar position="fixed" className="glass-nav" elevation={0} color="inherit">
      <Container maxWidth="md">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Typography
            variant="h6"
            component="div"
            sx={{ 
              fontWeight: 800, 
              color: 'primary.main', 
              letterSpacing: '-0.5px',
              cursor: 'pointer'
            }}
          >
            SocialOrbit
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: 'background.default', px: 1.5, py: 0.5, borderRadius: 20 }}>
              <AccountCircle fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {user?.username}
              </Typography>
            </Box>
            <IconButton onClick={logout} color="error" size="small">
              <LogoutIcon fontSize="small" />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
