import React, { useEffect } from 'react'
import { TiEdit } from "react-icons/ti";
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import { getResumeAPI, updateResumeAPI } from '../service/allApi';
import { TiDeleteOutline } from 'react-icons/ti';
import { toast } from 'react-toastify';

function Edit({ editID , setresumeData}) {

    const [editResumeData, setEditResumeData] = useState({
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

        id: ""
    });
    const [show, setShow] = useState(false);

    const [editInputSkill, setEditInputSkill] = useState("")

    const handleClose = () => setShow(false);

    const handleShow = () => {
        setShow(true);
        getEditResume();
    }

    const getEditResume = async () => {
        try {
            const result = await getResumeAPI(editID)
            console.log(result);
            setEditResumeData(result.data);

        } catch (error) {
            console.log(error);
        }
    }

    const handleDeleteSkill = (deleteSkill) => {
        setEditResumeData({ ...editResumeData, skills: editResumeData.skills.filter((item) => item !== deleteSkill) })
    }

    const handleUpdate = async () => {
        try {

            const result = await updateResumeAPI(editID, editResumeData)
            if (!editResumeData.skills || !editResumeData.name || !editResumeData.jobTitle || !editResumeData.location || !editResumeData.email || !editResumeData.phoneNumber || !editResumeData.github || !editResumeData.linkedIn || !editResumeData.portfolio || !editResumeData.courseName || !editResumeData.college || !editResumeData.university || !editResumeData.year || !editResumeData.jobRole || !editResumeData.company || !editResumeData.companyLocation || !editResumeData.duration || !editResumeData.summary) {
                toast.warn("Form is incomplete! Please fill all values.");
            } else {
                console.log(result);
                setresumeData(result.data)
                handleClose();
            }
        } catch (error) {
            console.log(error);
        }
    }

    const addSkill = (addSkill) => {
        if (!addSkill) {
            toast.warn("Please enter a skill!")
        } else {
            if (editResumeData.skills.includes(addSkill)) {
                toast.warn("Skill already added..")
            } else {
                setEditResumeData({ ...editResumeData, skills: [...editResumeData.skills, addSkill] })
            }
            setEditInputSkill("")
        }
    }

    return (
        <div>
            <Button variant="primary" onClick={handleShow}>
                <TiEdit size={25} />
            </Button>

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Modal title</Modal.Title>
                </Modal.Header>
                <Modal.Body className='p-4'>
                    <h3>Basic Information</h3>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Full Name"
                                value={editResumeData?.name}
                                onChange={(e) => setEditResumeData({ ...editResumeData, name: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Job Title"
                                value={editResumeData?.jobTitle}
                                onChange={(e) => setEditResumeData({ ...editResumeData, jobTitle: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Location"
                                value={editResumeData?.location}
                                onChange={(e) => setEditResumeData({ ...editResumeData, location: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                    </Grid>
                    <h3 className='mt-3'>Contact Details</h3>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Email"
                                value={editResumeData?.email}
                                onChange={(e) => setEditResumeData({ ...editResumeData, email: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Phone Number"
                                value={editResumeData?.phoneNumber}
                                onChange={(e) => setEditResumeData({ ...editResumeData, phoneNumber: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Github Profile Link"
                                value={editResumeData?.github}
                                onChange={(e) => setEditResumeData({ ...editResumeData, github: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Linkedin Profile Link"
                                value={editResumeData?.linkedIn}
                                onChange={(e) => setEditResumeData({ ...editResumeData, linkedIn: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Portfolio Link"
                                value={editResumeData?.portfolio}
                                onChange={(e) => setEditResumeData({ ...editResumeData, portfolio: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                    </Grid>
                    <h3 className='mt-3'>Education Details</h3>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                value={editResumeData?.courseName}
                                onChange={(e) => setEditResumeData({ ...editResumeData, courseName: e.target.value })}
                                label="Course Name"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="College Name"
                                value={editResumeData?.college}
                                onChange={(e) => setEditResumeData({ ...editResumeData, college: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="University"
                                value={editResumeData?.university}
                                onChange={(e) => setEditResumeData({ ...editResumeData, university: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Year of Passout"
                                value={editResumeData?.year}
                                onChange={(e) => setEditResumeData({ ...editResumeData, year: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                    </Grid>
                    <h3 className='mt-3'>Work Experience</h3>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Job or Internship"
                                value={editResumeData?.jobRole}
                                onChange={(e) => setEditResumeData({ ...editResumeData, jobRole: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Company Name"
                                value={editResumeData?.company}
                                onChange={(e) => setEditResumeData({ ...editResumeData, company: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Location"
                                value={editResumeData?.companyLocation}
                                onChange={(e) => setEditResumeData({ ...editResumeData, companyLocation: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Duration"
                                value={editResumeData?.duration}
                                onChange={(e) => setEditResumeData({ ...editResumeData, duration: e.target.value })}
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                    </Grid>
                    <h3 className='mt-3'>Skills & Certifications</h3>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Add Skill"
                                value={editInputSkill}
                                onChange={(e) => setEditInputSkill(e.target.value)}
                                multiline
                                variant="standard"
                                fullWidth />
                            <Button onClick={() => addSkill(editInputSkill)} className='mt-3 border' variant='outlined'>ADD +</Button>
                            <div className='mt-3'>
                                <h5>Selected skills :</h5>
                                <div>
                                    {
                                        editResumeData?.skills.map((item) => (
                                            <span className='btn btn-primary m-2'>{item}<Button onClick={() => handleDeleteSkill(item)}><TiDeleteOutline /></Button></span>
                                        ))
                                    }
                                </div>
                            </div>
                        </Grid>
                    </Grid>
                    <h3 className='mt-3'>Professional Summary</h3>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                id="standard-multiline-flexible"
                                label="Write a summary of yourself"
                                value={editResumeData?.summary}
                                onChange={(e) => setEditResumeData({ ...editResumeData, summary: e.target.value })}
                                multiline
                                rows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                    </Grid>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" className='btn btn-danger' onClick={handleClose}>
                        Close
                    </Button>
                    <Button onClick={handleUpdate} variant="primary" className='btn btn-success'>Save Changes</Button>
                </Modal.Footer>
            </Modal>
        </div>

    )
}

export default Edit