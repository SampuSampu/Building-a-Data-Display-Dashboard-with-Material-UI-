import { Card, CardContent, CardMedia, Typography, Button, Box, Chip } from '@mui/material';
import { Person, Email, CalendarToday, School } from '@mui/icons-material';
import profilePhoto from '../assets/Ignacio, Marcus Ace F.jpg';

const ProfileCard = () => {
  return (
    <Card sx={{ maxWidth: 400, margin: 'auto', boxShadow: 3 }}>
      <CardMedia
        component="img"
        height="500"
        image={profilePhoto}
        alt="Ignacio's profile"
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ textAlign: 'center' }}>
        <Typography variant="h5" component="h2" gutterBottom color="primary">
          Ignacio, Marcus Ace F.
        </Typography>
        <Chip 
          label="3rd Year BSIT Student" 
          color="secondary" 
          size="small" 
          sx={{ mb: 2 }}
          icon={<School />}
        />
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, justifyContent: 'center' }}>
          <Email sx={{ mr: 1, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            ignacio.ma.bsinfotech@gmail.com
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, justifyContent: 'center' }}>
          <CalendarToday sx={{ mr: 1, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            Joined September 2023
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary" paragraph>
          A 3rd Year BSIT student at Eulogido Amang Rodriguez Institute of Science and Technology. 
          A average joe when it comes to coding and technology, but will always commit to the task at hand.
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
          <Button variant="contained" color="primary" startIcon={<Person />}>
            View Profile
          </Button>
          <Button variant="outlined" color="secondary">
            Contact
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;