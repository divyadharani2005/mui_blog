import { Box, Button, Container, TextField, Typography } from '@mui/material'
import React from 'react'

const Formmui = () => {
  return (
    <Container maxWidth="md" sx={{mt:4}}>
        <Typography variant='h5'>
            Contact Form
            <Box sx={{display:'flex', flexDirection:'column',gap:'2'}}>
                <TextField label='Name' variant='outlined' />
                <br />
                <TextField label='Email' variant='outlined' />
                 <br />
                <TextField label='Message' multiline rows={5} variant='outlined' />
                 <br />
                <Button variant='contained' color='primary'>Send</Button>
            </Box>
        </Typography>
    </Container>
  )
}

export default Formmui
