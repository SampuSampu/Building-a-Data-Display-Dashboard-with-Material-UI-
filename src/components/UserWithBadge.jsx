import { Box, Avatar, Badge, Typography, Paper } from '@mui/material';
import { Notifications, Mail } from '@mui/icons-material';

const UserWithBadge = () => {
  return (
    <Paper sx={{ p: 4, maxWidth: 400, margin: 'auto', textAlign: 'center' }}>
      <Typography variant="h6" gutterBottom color="secondary">
        User Notifications
      </Typography>
      
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 4, mt: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Badge 
            badgeContent={5} 
            color="error"
            overlap="circular"
          >
            <Avatar 
              sx={{ 
                width: 64, 
                height: 64, 
                bgcolor: 'primary.main',
                mb: 1
              }}
            >
              <Mail />
            </Avatar>
          </Badge>
          <Typography variant="body2">Unread Messages</Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Badge 
            badgeContent={12} 
            color="secondary"
            overlap="circular"
          >
            <Avatar 
              sx={{ 
                width: 64, 
                height: 64, 
                bgcolor: 'secondary.main',
                mb: 1
              }}
            >
              <Notifications />
            </Avatar>
          </Badge>
          <Typography variant="body2">Notifications</Typography>
        </Box>
      </Box>
    </Paper>
  );
};

export default UserWithBadge;