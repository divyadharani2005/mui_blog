import { Badge,IconButton, Toolbar, Typography } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SearchIcon from '@mui/icons-material/Search';
import FavoriteIcon from '@mui/icons-material/Favorite';
import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';


import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
 const Header = () => {
    const [open, setOpen] = React.useState(false);
    
      const toggleDrawer = (newOpen) => () => {
        setOpen(newOpen);
      };
      const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <List>
        {['Subject', 'Attendance', 'Send email', 'Apply leave'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {['All mail', 'Trash', 'Spam'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
  return (
<>
    <Toolbar>
      <IconButton color='inherit'>
        <MenuIcon onClick={toggleDrawer(true)}/>

    </IconButton>
    <Typography  sx={{flexGrow:1,textTransform:'uppercase'}} varient='h6'>Blogging Website</Typography>
    <IconButton color='inherit'>
        <Badge badgeContent={4} color='error'>
        <NotificationsNoneIcon />
        </Badge>
    </IconButton>
    <IconButton color='inherit'>
        <AccountCircleIcon />
    </IconButton>
    <IconButton color='inherit'>
        <FavoriteIcon />
    </IconButton>
    <IconButton color='inherit'>
        <SearchIcon />
    </IconButton>
    
    </Toolbar>
    
    <Divider sx={{color:'whitesmoke'}} />
    <Toolbar sx={{fontSize:20,justifyContent:'center'}}>Express your thoughts as blog here in MUI blogs</Toolbar>
    <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
</>
  )
}

export default Header
