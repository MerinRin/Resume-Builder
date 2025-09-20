import React from 'react'
import Divider from '@mui/material/Divider';
import { MdDownload } from "react-icons/md";
import { FaHistory } from "react-icons/fa";
import Edit from './Edit';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function Preview({ resumeData, editID, setresumeData, isFinished }) {

    console.log(resumeData);

    const downloadPDF = async () => {
        const input = document.getElementById("result")
        const canvas = await html2canvas(input, { scale: 2 })
        const imgData = canvas.toDataURL("image/png")

        const pdf = new jsPDF("p", "mm", "a4")
        const pdfwidth = pdf.internal.pageSize.getWidth()
        const pdfHeight = (canvas.height * pdfwidth) / canvas.width
        pdf.addImage(imgData, "png", 0, 0, pdfwidth, pdfHeight)
        pdf.save("resume.pdf")
    }

    return (
        <>
            <div className='ms-5'>
                <div className='d-flex justify-content-end gap-3 mt-5 me-5'>
                    {isFinished && <div>
                        <button onClick={downloadPDF} className='btn btn-primary'><MdDownload size={25} /></button>
                        <Edit editID={editID} setresumeData={setresumeData} />
                    </div>
                    }

                    <Link to={'/history'}><button className='btn btn-primary'><FaHistory />
                    </button></Link>
                    <Link to={'/'}><button className='btn btn-primary'>Back</button></Link>

                </div>
                <div id='result' className='mx-5 my-3 shadow p-5 rounded-4'>
                    <div className='text-center'>
                        <h2 className='pt-3'>{resumeData.name}</h2>
                        <span className='pt-2 text-primary'>{resumeData.jobTitle}</span>
                        <h6 className='mt-2'>{resumeData.phoneNumber} | {resumeData.email} | {resumeData.location}</h6>
                    </div>
                    <div className='my-2 text-center'>
                        <a href={resumeData.github} className='me-3'>Github</a>|
                        <a href={resumeData.linkedIn} className='me-3'> LinkedIn</a>|
                        <a href={resumeData.portfolio} className='me-3'> Portfolio</a>
                    </div>
                    <div>
                        <Divider className='mb-2'>Summary</Divider>
                        <p style={{ textAlign: 'justify' }}>{resumeData.summary}</p>
                    </div>
                    <div className='my-2 text-center'>
                        <Divider className='mb-2'>Education</Divider>
                        <h6 className='mt-2'>{resumeData.courseName}</h6>
                        <h6>{resumeData.college} | {resumeData.university} | {resumeData.year}</h6>
                    </div>
                    <div className='my-4 text-center'>
                        <Divider className='mb-2'>Professional Experience</Divider>
                        <h6 className='mt-2'>{resumeData.jobRole}</h6>
                        <h6>{resumeData.company} | {resumeData.companyLocation}  | {resumeData.duration}</h6>
                    </div>
                    <div className='my-2 text-center'>
                        <Divider className='my-2'>Skills</Divider>
                        <div className='my-4'>
                            {
                                resumeData.skills ? resumeData.skills.map((item) => (
                                    <span className='btn btn-primary m-2'>{item}</span>
                                )) : ""
                            }
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Preview