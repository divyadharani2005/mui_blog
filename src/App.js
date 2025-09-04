import { Button, Container } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import DeleteIcon from '@mui/icons-material/Delete';
import './App.css';
import Header from './components/Header';
import Post1 from './components/Post1';

import Formbootstrap from './components/Form_bootstrap';
import Formmui from './components/Formmui';
import PrimarySearchAppBar from './components/Appbar';
import MediaCard from './components/Card1';
import RecipeReviewCard1 from './components/Card2';


function App() {
  return (
    // <Container>
    //  <Header />
    //  <Post1 />
    //  </Container>
    // <Formbootstrap />
    // <Formmui />
    <>
    <PrimarySearchAppBar />
    <MediaCard />
    <RecipeReviewCard1 />
    </>
   
  );
}

export default App;
   