import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { FaFileWord } from "react-icons/fa";
import { FaFileDownload } from "react-icons/fa";
import CardActions from '@mui/material/CardActions';
import { Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

function Resumegenerator() {
  return (
    <div className='container my-5'>
            <div className="row justify-content-center g-4 gap-5">
                <h1 className='text-center pt-5 fs-3'>Create a job-winning Resume in minutes</h1>
                <div className="col-md-4">
                    <Card sx={{ maxWidth: 450 }}>
                        <CardContent className='d-flex flex-column align-items-center justify-content-center p-5'>
                            <FaFileWord size={60} />
                            <Typography gutterBottom variant="h5" component="div" className='p-3'>
                                Add your information
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>

                                Add pre-written examples to each section
                            </Typography>
                        </CardContent>
                    </Card>
                </div>
                <div className="col-md-4">
                    <Card sx={{ maxWidth: 450 }}>
                        <CardContent className='d-flex flex-column align-items-center justify-content-center p-5'>
                            <FaFileDownload size={60} />
                            <Typography gutterBottom variant="h5" component="div" className='p-3'>
                                Download your Resume
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                Download and start applying
                            </Typography>
                        </CardContent>
                    </Card>
                </div>
                <div className='d-flex justify-content-center'>
                    <Link to="/form">
                        <Button variant="contained" size="large" color="primary">
                            Start Now
                        </Button>
                    </Link>
                </div>

            </div>
        </div>
  )
}

export default Resumegenerator