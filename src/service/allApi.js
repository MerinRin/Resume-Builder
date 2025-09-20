//1. add resume details to the server - post - reqbody
import { commonApi } from "./commonApi";
import { serverURL } from "./serverURL";

export const addResumeAPI = async (reqBody)=>{
    return await commonApi("post", `${serverURL}/resumes`, reqBody)
}

export const getAllResumeAPI = async ()=>{
    return await commonApi("GET", `${serverURL}/resumes`, "")
}

export const deleteAllResumeAPI = async (id)=>{
    return await commonApi("DELETE", `${serverURL}/resumes/${id}`, "")
}

export const getResumeAPI = async (id)=>{
    return await commonApi("GET", `${serverURL}/resumes/${id}`, "")
}

export const updateResumeAPI = async (id, reqBody)=>{
    return await commonApi("PUT", `${serverURL}/resumes/${id}`, reqBody)
}

