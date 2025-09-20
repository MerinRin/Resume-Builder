import React from 'react'
import { Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

function Landingpage() {
    return (
        <>
            <div style={{ fontFamily: 'Poppins, sans-serif' }}>
                {/* Hero Section */}
                <div
                    style={{backgroundImage: `linear-gradient(rgba(10,10,10,0.6), rgba(10,10,10,0.6)), url('https://th.bing.com/th/id/R.9be3e52348c472362cee5d12cfa8777a?rik=3neFy%2fUkQa1ypA&riu=http%3a%2f%2fsrinsofttech.com%2fimages%2fcorporate%2fsrinsoft-overview.jpg&ehk=WYtgwOir%2bBQLsd0r3oALtIgyQCB%2bb0Je2KQikHK1UQs%3d&risl=&pid=ImgRaw&r=0')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        height: '100vh',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                        textAlign: 'center',
                        color: 'white'}}>
                    <Typography variant="h2" className="fw-bold mb-3"> Build Your Resume Faster <br />
                        with{' '} <span style={{ color: 'orange', fontSize: '60px', fontWeight: '600' }}> Resume</span>Builder
                    </Typography>

                    <Typography variant="h6" className="mb-4">
                        Stand out in the job market with professional designs.
                    </Typography>

                    <Link to="/resumegenerator">
                        <Button variant="contained" size="large" color="primary">
                            Start Now
                        </Button>
                    </Link>
                </div>
            </div>

        </>
    )
}

export default Landingpage