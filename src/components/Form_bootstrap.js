import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Container, Form } from 'react-bootstrap';

const Formbootstrap = () => {
  return (
   <Container>
    <h3>Contact Form</h3>
    <Form  style={{maxWidth:'500px'}}>
        <Form.Group className='mb-3'>
        <Form.Label>Name</Form.Label>
        <Form.Control type='text' placeholder='Enter your name'></Form.Control>
        </Form.Group>
        <Form.Group className='mb-3'>
        <Form.Label>Phone</Form.Label>
        <Form.Control type='number' placeholder='Enter your number'></Form.Control>
        </Form.Group>
        <Form.Group className='mb-3'>
        <Form.Label>Address</Form.Label>
        <Form.Control as='textarea' rows='5' placeholder='Enter your Address'></Form.Control>
        </Form.Group>
        <Button type='Submit' variant='primary'>Submit</Button>
    </Form>
   </Container>
  )
}

export default Formbootstrap
