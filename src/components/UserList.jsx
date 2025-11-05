import { List, ListItem, ListItemAvatar, Avatar, ListItemText, Box, Chip } from '@mui/material';
import { Person, Code, School, Palette } from '@mui/icons-material';

const UserList = () => {
  const users = [
    { 
      name: 'Marcus Ace', 
      role: 'BSIT Student', 
      avatar: 'MB', 
      status: 'active',
      icon: <School />
    },
    { 
      name: 'Sarah Chen', 
      role: 'Frontend Developer', 
      avatar: 'S', 
      status: 'active',
      icon: <Code />
    },
    { 
      name: 'Mike Rodriguez', 
      role: 'Project Manager', 
      avatar: 'M', 
      status: 'busy',
      icon: <Person />
    },
    { 
      name: 'Emily Watson', 
      role: 'UI/UX Designer', 
      avatar: 'E', 
      status: 'active',
      icon: <Palette />
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'busy': return 'warning';
      case 'away': return 'default';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ maxWidth: 600, margin: 'auto' }}>
      <List sx={{ bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
        {users.map((user, index) => (
          <ListItem key={index} divider={index < users.length - 1}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: user.name === 'Marcus Ace' ? 'primary.main' : 'secondary.main' }}>
                {user.avatar}
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {user.name}
                  <Chip 
                    label={user.status} 
                    color={getStatusColor(user.status)}
                    size="small"
                  />
                </Box>
              }
              secondary={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                  {user.icon}
                  <span>{user.role}</span>
                </Box>
              }
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default UserList;