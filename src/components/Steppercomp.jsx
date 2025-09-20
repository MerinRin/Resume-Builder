import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import { TbJoinBevel } from 'react-icons/tb';
import { TiDeleteOutline } from 'react-icons/ti';
import { addResumeAPI } from '../service/allApi';
import { toast } from 'react-toastify';

const steps = ['Basic Information', 'Contact Details', 'Education Details', 'Work Experience', 'Skills & Certifications', 'Review & Submit'];

function Steppercomp({ resumeData, setresumeData, setIsFinished, setEditID}) {
    console.log(resumeData);

    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set());

    const [inputSkill, setInputSkill] = useState("")
    console.log(inputSkill);

    const suggestions = ["HTML", "CSS", "JavaScript", "React", "AngularJS"]

    const { skills, name, jobTitle, location, email, phoneNumber, github, linkedIn, portfolio, courseName, college, university, year, jobRole, company, companyLocation, duration, summary } = resumeData;
    console.log("skill array", skills);

    const addSkill = (skill) => {
        if (!skill) {
            toast.warn("Please enter a skill!")
        } else {
            if (skills.includes(skill)) {
                toast.warn("Skill already added..")
            } else {
                setresumeData({ ...resumeData, skills: [...skills, skill] })
            }
            setInputSkill("")
        }
    }
    const handleDeleteSkill = (deleteSkill) => {
        setresumeData({ ...resumeData, skills: skills.filter((item) => item !== deleteSkill) })
    }
    const handleSubmitResume = async () => {
        if (!skills || !name || !jobTitle || !location || !email || !phoneNumber || !github || !linkedIn || !portfolio || !courseName || !college || !university || !year || !jobRole || !company || !companyLocation || !duration || !summary) {
            toast.warn("Form is incomplete! Please fill all values.");
            
        } else {
            try {
                const result = await addResumeAPI(resumeData)
                console.log(result);
                setEditID(result.data.id)
                
                if (result.status >= 200 && result.status <= 299) {
                    toast.success("Resume added successfully");
                    setIsFinished(true)
                    
                } else {
                    toast.error("Error :( Try again later!");
                }
            } catch (error) {
                console.log(`Error ${error}`);
                toast.error("Server Error! :(  Try again later!")
            }

        }
    }
    const isStepOptional = (step) => {
        return step === 1;
    };
    const isStepSkipped = (step) => {
        return skipped.has(step);
    };
    const handleNext = () => {
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };
    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };
    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            // You probably want to guard against something like this,
            // it should never occur unless someone's actively trying to break something.
            throw new Error("You can't skip a step that isn't optional.");
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values());
            newSkipped.add(activeStep);
            return newSkipped;
        });
    };
    const handleReset = () => {
        setActiveStep(0);
        setresumeData(
            {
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
                summary: ""
            }
        )
    };
    const renderStepperContent = (steps) => {
        switch (steps) {
            case 0: return (
                <>
                    <h3>Basic Information</h3>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, name: e.target.value })}
                                value={resumeData.name}
                                id="standard-multiline-flexible"
                                label="Full Name"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, jobTitle: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.jobTitle}
                                label="Job Title"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, location: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.location}
                                label="Location"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                    </Grid>

                </>
            )
            case 1: return (
                <>
                    <h3>Contact Details</h3>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, email: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.email}
                                label="Email"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, phoneNumber: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.phoneNumber}
                                label="Phone Number"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, github: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.github}
                                label="Github Profile Link"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, linkedIn: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.linkedIn}
                                label="Linkedin Profile Link"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, portfolio: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.portfolio}
                                label="Portfolio Link"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                    </Grid>
                </>
            )
            case 2: return (
                <>
                    <h3>Education Details</h3>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, courseName: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.courseName}
                                label="Course Name"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, college: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.college}
                                label="College Name"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, university: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.university}
                                label="University"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, year: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.year}
                                label="Year of Passout"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                    </Grid>
                </>
            )
            case 3: return (
                <>
                    <h3>Work Experience</h3>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, jobRole: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.jobRole}
                                label="Job or Internship"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, company: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.company}
                                label="Company Name"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, companyLocation: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.companyLocation}
                                label="Location"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, duration: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.duration}
                                label="Duration"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                    </Grid>

                </>
            )
            case 4: return (
                <>
                    <h3>Skills & Certifications</h3>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField onChange={(e) => setInputSkill(e.target.value)}
                                id="standard-multiline-flexible"
                                label="Add Skill"
                                value={inputSkill}
                                multiline
                                variant="standard"
                                fullWidth />
                            <Button onClick={() => addSkill(inputSkill)} className='mt-3' variant='outlined'>ADD +</Button>
                            <div className='mt-3'>
                                <h5>Suggestions :</h5>
                                <div>
                                    {
                                        suggestions?.map((item, index) => (
                                            <Button key={index} onClick={() => addSkill(item)} className='m-2' variant='outlined'>{item}</Button>
                                        ))
                                    }
                                </div>
                            </div>
                            <div className='mt-3'>
                                <h5>Added skills :</h5>
                                <div>
                                    {
                                        skills ? skills.map((item, index) => (
                                            <span className='btn btn-primary m-2'>{item}<button onClick={() => handleDeleteSkill(item)} className='btn btn-primary'><TiDeleteOutline /></button></span>
                                        )) : ""
                                    }
                                </div>
                            </div>
                        </Grid>
                    </Grid>
                </>
            )
            case 5: return (
                <>
                    <h3>Professional Summary</h3>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField onChange={(e) => setresumeData({ ...resumeData, summary: e.target.value })}
                                id="standard-multiline-flexible"
                                value={resumeData.summary}
                                label="Write a summary of yourself"
                                multiline
                                rows={4}
                                variant="standard"
                                fullWidth />
                        </Grid>
                    </Grid>
                </>
            )
            default: return null;
        }
    }

    return (
        <Box style={{ marginTop: '110px' }} sx={{ width: '100%' }}>
            <Stepper activeStep={activeStep}>
                {steps.map((label, index) => {
                    const stepProps = {};
                    const labelProps = {};
                    if (isStepSkipped(index)) {
                        stepProps.completed = false;
                    }
                    return (
                        <Step key={label} {...stepProps}>
                            <StepLabel {...labelProps}>{label}</StepLabel>
                        </Step>
                    );
                })}
            </Stepper>
            {activeStep === steps.length ? (
                <React.Fragment>
                    <Typography sx={{ mt: 2, mb: 1 }}>
                        All steps completed - you&apos;re finished
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                        <Box>
                            <div className="d-flex justify-content-between gap-3">
                                <button className="btn btn-danger" onClick={handleReset}>Reset</button>
                                <button onClick={handleSubmitResume} className="btn btn-success">Add Resume</button>
                            </div>
                        </Box>
                    </Box>
                </React.Fragment>
            ) : (
                <React.Fragment>
                    <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
                    {renderStepperContent(activeStep)}


                    <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                        <Button
                            color="inherit"
                            disabled={activeStep === 0}
                            onClick={handleBack}
                            sx={{ mr: 1 }}
                        >
                            Back
                        </Button>
                        <Box sx={{ flex: '1 1 auto' }} />
                        {isStepOptional(activeStep) && (
                            <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                                Skip
                            </Button>
                        )}
                        <Button onClick={handleNext}>
                            {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                        </Button>
                    </Box>
                </React.Fragment>
            )}
        </Box>
    )
}

export default Steppercomp


