import { ThemeProvider, Container, Typography, Box, Grid, Paper, alpha } from '@mui/material';
import theme from './theme';
import ProfileCard from './components/ProfileCard';
import UserList from './components/UserList';
import UserWithBadge from './components/UserWithBadge';
import DataTable from './components/DataTable';
import FAQAccordion from './components/FAQAccordion';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{
        minHeight: '100vh',
        background: `linear-gradient(-45deg, ${alpha(theme.palette.primary.main, 0.08)} 0%, ${alpha(theme.palette.secondary.main, 0.08)} 50%, ${alpha('#FF6B6B', 0.05)} 100%)`,
        backgroundSize: '400% 400%',
        animation: 'gradientShift 15s ease infinite',
        py: 4,
        '@keyframes gradientShift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' }
        }
      }}>
        <Container maxWidth="xl">
          <Box sx={{
            textAlign: 'center',
            mb: 8,
            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
            p: 5,
            borderRadius: '20px',
            border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
            backdropFilter: 'blur(20px)',
            boxShadow: `0 20px 40px ${alpha(theme.palette.primary.main, 0.1)}`,
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              borderRadius: '20px 20px 0 0'
            }
          }}>
            <Typography 
              variant="h1" 
              component="h1" 
              gutterBottom 
              sx={{ 
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main}, ${theme.palette.primary.light})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                fontSize: { xs: '3rem', md: '4rem' },
                fontWeight: '800',
                letterSpacing: '-0.02em',
                mb: 2
              }}
            >
              Student Portal
            </Typography>
            <Typography 
              variant="h5" 
              component="p" 
              sx={{ 
                color: 'text.secondary',
                fontWeight: '300',
                letterSpacing: '0.05em',
                opacity: 0.8
              }}
            >
              Your Academic Command Center
            </Typography>
          </Box>

          <Grid container spacing={4} alignItems="stretch">
            
            <Grid item xs={12} lg={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, height: '100%' }}>
                
                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 4, 
                    borderRadius: '24px',
                    background: `linear-gradient(145deg, ${alpha(theme.palette.primary.main, 0.12)} 0%, ${alpha(theme.palette.primary.dark, 0.08)} 100%)`,
                    border: `2px solid ${alpha(theme.palette.primary.main, 0.15)}`,
                    backdropFilter: 'blur(25px)',
                    transform: 'translateY(0)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: `0 15px 35px ${alpha(theme.palette.primary.main, 0.15)}`,
                    '&:hover': {
                      transform: 'translateY(-8px) scale(1.02)',
                      boxShadow: `0 25px 50px ${alpha(theme.palette.primary.main, 0.25)}`,
                      border: `2px solid ${alpha(theme.palette.primary.main, 0.3)}`
                    }
                  }}
                >
                  <Typography variant="h5" gutterBottom color="primary" fontWeight="700" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box component="span" sx={{ fontSize: '1.5em' }}>👤</Box>
                    My Profile
                  </Typography>
                  <ProfileCard />
                </Paper>

                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 3, 
                    borderRadius: '20px',
                    background: `linear-gradient(145deg, ${alpha(theme.palette.secondary.main, 0.12)} 0%, ${alpha(theme.palette.secondary.dark, 0.08)} 100%)`,
                    border: `2px solid ${alpha(theme.palette.secondary.main, 0.15)}`,
                    backdropFilter: 'blur(25px)',
                    transform: 'translateY(0) rotate(0deg)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: `0 12px 30px ${alpha(theme.palette.secondary.main, 0.15)}`,
                    '&:hover': {
                      transform: 'translateY(-6px) rotate(1deg)',
                      boxShadow: `0 20px 45px ${alpha(theme.palette.secondary.main, 0.25)}`
                    }
                  }}
                >
                  <Typography variant="h5" gutterBottom color="secondary" fontWeight="700" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box component="span" sx={{ fontSize: '1.5em' }}>🔔</Box>
                    Alerts
                  </Typography>
                  <UserWithBadge />
                </Paper>
              </Box>
            </Grid>

            <Grid item xs={12} lg={6}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, height: '100%' }}>
                
                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 4, 
                    borderRadius: '24px',
                    background: `linear-gradient(145deg, ${alpha('#000', 0.05)} 0%, ${alpha('#333', 0.08)} 100%)`,
                    border: `2px solid ${alpha('#666', 0.1)}`,
                    backdropFilter: 'blur(25px)',
                    boxShadow: `0 20px 40px ${alpha('#000', 0.1)}`,
                    flex: 1,
                    transition: 'all 0.4s ease',
                    '&:hover': {
                      boxShadow: `0 25px 50px ${alpha('#000', 0.15)}`,
                      border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`
                    }
                  }}
                >
                  <Typography variant="h4" gutterBottom sx={{ 
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      color: 'transparent',
                      fontWeight: '700',
                      mb: 3,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2
                  }}>
  <Box component="span" sx={{ fontSize: '1.3em' }}>📊</Box>
  User Analytics
</Typography>
                  <DataTable />
                </Paper>
              </Box>
            </Grid>

            <Grid item xs={12} lg={3}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, height: '100%' }}>
                
                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 3, 
                    borderRadius: '20px',
                    background: `linear-gradient(145deg, ${alpha('#4ECDC4', 0.15)} 0%, ${alpha('#2A9D8F', 0.1)} 100%)`,
                    border: `2px solid ${alpha('#4ECDC4', 0.2)}`,
                    backdropFilter: 'blur(25px)',
                    transform: 'translateY(0) rotate(0deg)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: `0 15px 35px ${alpha('#4ECDC4', 0.15)}`,
                    '&:hover': {
                      transform: 'translateY(-6px) rotate(-1deg)',
                      boxShadow: `0 22px 45px ${alpha('#4ECDC4', 0.25)}`
                    }
                  }}
                >
                  <Typography variant="h5" gutterBottom sx={{ 
                    color: '#2A9D8F', 
                    fontWeight: "700", 
                    mb: 2,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1
                  }}>
                    <Box component="span" sx={{ fontSize: '1.5em' }}>👥</Box>
                    Squad
                  </Typography>
                  <UserList />
                </Paper>

                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 3, 
                    borderRadius: '20px',
                    background: `linear-gradient(145deg, ${alpha('#FFD166', 0.12)} 0%, ${alpha('#06D6A0', 0.1)} 100%)`,
                    border: `2px solid ${alpha('#06D6A0', 0.2)}`,
                    backdropFilter: 'blur(25px)',
                    transform: 'translateY(0)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: `0 12px 30px ${alpha('#06D6A0', 0.15)}`,
                    '&:hover': {
                      transform: 'translateY(-6px) scale(1.02)',
                      boxShadow: `0 20px 45px ${alpha('#06D6A0', 0.25)}`
                    }
                  }}
                >
                  <Typography variant="h5" gutterBottom sx={{ 
                    color: '#06D6A0', 
                    fontWeight: "700", 
                    mb: 2,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1
                  }}>
                    <Box component="span" sx={{ fontSize: '1.5em' }}>💬</Box>
                    Help Center
                  </Typography>
                  <FAQAccordion />
                </Paper>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ 
            textAlign: 'center', 
            mt: 8, 
            pt: 4, 
            borderTop: `2px solid ${alpha(theme.palette.primary.main, 0.1)}`,
            background: `linear-gradient(90deg, transparent, ${alpha(theme.palette.primary.main, 0.05)}, transparent)`,
            borderRadius: '20px',
            p: 3
          }}>
            <Typography variant="body1" sx={{ 
              color: 'text.secondary',
              fontWeight: '500',
              letterSpacing: '0.1em'
            }}>
              Crafted with 💙 • React + Material-UI
            </Typography>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;