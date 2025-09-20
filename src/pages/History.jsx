import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { getAllResumeAPI } from '../service/allApi';
import { MdOutlineDeleteOutline } from "react-icons/md";
import { deleteAllResumeAPI } from '../service/allApi';


function History() {

    const [resumeData, setResumeData] = useState([])

    const getResume = async () => {
        try {
            const result = await getAllResumeAPI()
            console.log(result);
            setResumeData(result.data);
        } catch (error) {
            console.log(`error in getresume : ${error}`);
        }
    }
    console.log(resumeData);

    const handleDelete= async (id)=>{
      try {
        const result= await deleteAllResumeAPI(id);
        console.log(result);
        getResume();
      } catch (error) {
        console.log(error);
      }
      
    }

    useEffect(() => {
        getResume()
    }, [])

    return (
        <>
            <div className='py-3 container'>
                <h1 className='text-center py-4'>Resume Downloaded History</h1>
                <div className='d-flex justify-content-end me-3'>
                    <Link to={'/form'}><button className='btn btn-primary'>BACK</button></Link>
                </div>
                <div className='row'>
                    {
                        resumeData?.length > 0 ? (
                            resumeData?.map((item) => (
                                <div className='col-md-3 my-2'>
                                    <Card style={{ width: '100%' }}>
                                        <Card.Body>
                                            <div className="d-flex justify-content-between">
                                                <Card.Title>{item?.name}</Card.Title>
                                                <span onClick={()=>{handleDelete(item?.id)}} className='btn'><MdOutlineDeleteOutline /></span>
                                            </div>
                                            <Card.Subtitle className="mb-2 text-muted">{item?.jobTitle}</Card.Subtitle>
                                            <Card.Title>{item?.courseName}</Card.Title>
                                            <Card.Subtitle className="mb-2 text-muted">{item?.college} | {item?.university} | {item?.year}</Card.Subtitle>
                                        </Card.Body>
                                    </Card>
                                </div>
                            ))
                        ) : "NO RESUMES WERE ADDED"
                    }

                </div>
            </div>
        </>
    )
}

export default History