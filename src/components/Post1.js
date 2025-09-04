import { Button, Card, CardActions, CardContent, Grid, Typography } from '@mui/material'
import React from 'react'

const Post1 = () => {
  return (
    <>
    <Grid container rowSpacing={1} columnSpacing={{ xs:1,sm:2,md:3}}>
        <Grid size={6}>
                <Card sx={{
        backgroundImage:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuUKI8DXE1FmwPCSs9ohr6dgN8UYz9w2N-oA&s)',
        color:'white',
        backgroundPosition:'center',
        backgroundSize:'cover',
        padding:2
    }}>
        <CardContent>
            <Typography variant='h3'>Handloom Weaving</Typography>
            <Typography variant='h5'>A 'handloom' is a loom that is used to weave cloth without the use of any electricity. Hand weaving is done on pit looms or frame looms generally located in weavers' homes. Weaving is primarily the interlacing of two sets of yarn – the warp (length) and the weft (width).</Typography>
        </CardContent>
        <CardActions>
            <Button variant='contained' color='info'>Read More</Button>
        </CardActions>
    </Card>
        </Grid>
        <Grid size={6}>
             <Card sx={{
        backgroundImage:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuUKI8DXE1FmwPCSs9ohr6dgN8UYz9w2N-oA&s)',
        color:'white',
        backgroundPosition:'center',
        backgroundSize:'cover',
        padding:2
    }}>
        <CardContent>
            <Typography variant='h3'>Handloom Weaving</Typography>
            <Typography variant='h5'>A 'handloom' is a loom that is used to weave cloth without the use of any electricity. Hand weaving is done on pit looms or frame looms generally located in weavers' homes. Weaving is primarily the interlacing of two sets of yarn – the warp (length) and the weft (width).</Typography>
        </CardContent>
        <CardActions>
            <Button variant='contained' color='info'>Read More</Button>
        </CardActions>
    </Card>
        </Grid>
        <Grid size={6}>
            <Card sx={{
        backgroundImage:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuUKI8DXE1FmwPCSs9ohr6dgN8UYz9w2N-oA&s)',
        color:'white',
        backgroundPosition:'center',
        backgroundSize:'cover',
        padding:2
    }}>
        <CardContent>
            <Typography variant='h3'>Handloom Weaving</Typography>
            <Typography variant='h5'>A 'handloom' is a loom that is used to weave cloth without the use of any electricity. Hand weaving is done on pit looms or frame looms generally located in weavers' homes. Weaving is primarily the interlacing of two sets of yarn – the warp (length) and the weft (width).</Typography>
        </CardContent>
        <CardActions>
            <Button variant='contained' color='info'>Read More</Button>
        </CardActions>
    </Card>
        </Grid>
        <Grid size={6}>
          <Card sx={{
        backgroundImage:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuUKI8DXE1FmwPCSs9ohr6dgN8UYz9w2N-oA&s)',
        color:'white',
        backgroundPosition:'center',
        backgroundSize:'cover',
        padding:2
    }}>
        <CardContent>
            <Typography variant='h3'>Handloom Weaving</Typography>
            <Typography variant='h5'>A 'handloom' is a loom that is used to weave cloth without the use of any electricity. Hand weaving is done on pit looms or frame looms generally located in weavers' homes. Weaving is primarily the interlacing of two sets of yarn – the warp (length) and the weft (width).</Typography>
        </CardContent>
        <CardActions>
            <Button variant='contained' color='info'>Read More</Button>
        </CardActions>
    </Card>  
        </Grid>
    </Grid>
    </>
  )
}

export default Post1

