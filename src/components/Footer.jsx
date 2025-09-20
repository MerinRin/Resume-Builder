import React from 'react'
import { FaFacebook } from "react-icons/fa6";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';

function Footer() {
    return (
        <div className="container" id='footer'>
            
                <div className="row text-center text-md-start">
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold" style={{ fontSize: '30px' }}>
                            <span style={{ color: 'orange' }}>Resume</span>Builder
                        </h5>
                        <p className="small">
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus beatae ipsum quasi
                            nisi error dolores, assumenda, reprehenderit repellendus iusto.
                        </p>
                    </div>

                    <div className="col-md-4 mb-4 ps-5">
                        <h5 className="fw-bold ps-5" style={{ fontSize: '30px' }}>
                            <span style={{ color: 'orange' }}>Quick</span> Links
                        </h5>
                        <ul className="list-unstyled ps-5">
                            <li className=' ps-1'>Home</li>
                            <li className=' ps-1'>Resume Creator</li>
                            <li className=' ps-1'>History</li>
                        </ul>
                    </div>

                    <div className="col-md-4">
                        <h5 className="fw-bold" style={{ fontSize: '30px' }}>
                            <span style={{ color: 'orange' }}>Contact</span> Us
                        </h5>
                        <div className="d-flex mb-3">
                            <input
                                type="email"
                                className="form-control me-2"
                                placeholder="Enter your email..."
                            />
                            <button className="btn btn-outline-warning">SUBSCRIBE</button>
                        </div>

                        <div className="d-flex justify-content-center justify-content-md-start gap-3">
                            <FaFacebookF size={20} color="orange" />
                            <FaInstagram size={21} color="orange" />
                            <FaLinkedinIn size={22} color="orange" />
                            <FaXTwitter size={20} color="orange" />
                        </div>
                    </div>
                </div>
             
        </div>

    )
}

export default Footer