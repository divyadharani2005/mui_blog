import * as React from 'react';
import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { blue, green, red } from '@mui/material/colors';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CommentRoundedIcon from '@mui/icons-material/CommentRounded';
import { Toolbar } from '@mui/material';

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  marginLeft: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: 'rotate(0deg)',
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: 'rotate(180deg)',
      },
    },
  ],
}));

export default function RecipeReviewCard1() {
  const [expanded, setExpanded] = React.useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <Toolbar>
    <Card sx={{ maxWidth: 1600 }}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: blue[500] }} aria-label="about">
            T
          </Avatar>
        }
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon />
          </IconButton>
        }
        title="Techspot"
        subheader="July 30, 2025 at 11:27 AM"
      />
      <CardMedia
        component="img"
        height="194"
        image="https://www.techspot.com/images2/news/ts3_thumbs/2025/07/2025-07-30-ts3_thumbs-4f1-small.jpg"
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Google says that unlike rival Apple, it has not received a demand from the UK government to build a backdoor in its encrypted services. The tech giant had refused to answer a US Senator's question on the matter, but it has since confirmed it is not subject to a similar order as Apple.
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        <IconButton aria-label="add to favorites">
          <FavoriteIcon />
        </IconButton>
        <IconButton aria-label="share">
          <ShareIcon />
        </IconButton>
        <IconButton>
        <CommentRoundedIcon />
        </IconButton>
        <ExpandMore
          expand={expanded}
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="show more"
        >
          <ExpandMoreIcon />
        </ExpandMore>
      </CardActions>
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography sx={{ marginBottom: 2 }}>IN CONTEXT:</Typography>
          <Typography sx={{ marginBottom: 2 }}>
           Someone successfully censored a pair of uncomfortable articles that were previously accessible through Google Search. The unknown party exploited a clever trick along with a bug in Google's own search platform to effectively erase the URLs from the company's web index. 
          </Typography>
          <Typography sx={{ marginBottom: 2 }}>
            According to 404 Media, the censorship targeted Jack Poulson, an independent journalist who covers technology and national security. Poulson stumbled upon the issue when he noticed that two of his articles no longer appeared in Google Search results, even when he searched for the exact titles in quotation marks.
          </Typography>
          <Typography sx={{ marginBottom: 2 }}>
            The missing articles focused on Premise Data CEO Delwin Maurice Blackman, who was arrested in 2021 and charged with domestic violence. Poulson reported the incident to the Freedom of the Press Foundation, a nonprofit organization that defends journalists' rights. FPF's Deputy Director of Audience, Ahmed Zidan, took on the case and eventually uncovered a previously unknown bug in Google's "Refresh Outdated Content" tool.
          </Typography>
          <Typography>
           "We would really love Google and other social platforms to be more transparent with advocacy and press freedom organizations," Zidan stated. 
          </Typography>
        </CardContent>
      </Collapse>
    </Card>
    </Toolbar>
    );
   
}
