import React, { useState } from 'react'
import Steppercomp from '../components/Steppercomp'
import Preview from '../components/Preview'


function Form() {

  const [resumeData, setresumeData] = useState({
    name: "",
    jobTitle: "",
    location: "",

    email: "",
    phoneNumber: "",
    github: "",
    linkedIn: "",
    portfolio: "",

    courseName: "",
    college: "",
    university: "",
    year: "",

    jobRole: "",
    company: "",
    companyLocation: "",
    duration: "",

    skills: [],
    summary: "",
  })

  const [isFinished, setIsFinished] = useState(false)

  const [editID, setEditID] = useState("")
  return (
    <>
      <div className="container">
        {
           isFinished?
           <div className="row">
            <div className="col-md-3"></div>
            <div className="col-md-6">
                 <Preview isFinished={isFinished} resumeData={resumeData} editID={editID} setresumeData={setresumeData}/>
            </div>
            <div className="col-md-3"></div>
        </div> :
        <div className="row">
            <div className="col-md-6">
                <Steppercomp resumeData={resumeData} setresumeData={setresumeData} setIsFinished={setIsFinished} setEditID={setEditID}/>
            </div>
            <div className="col-md-6">
                 <Preview resumeData={resumeData}/>
            </div>
        </div>
        }
      </div>
    </>
  )
}

export default Form