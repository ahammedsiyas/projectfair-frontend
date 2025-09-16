import SERVER_URL from "./serverUrl";
import commonApi from "./commonAPI";

// api for registering user

 export const registerAPI=async(reqBody)=>{
     return await commonApi("POST",`${SERVER_URL}/register`,reqBody)
}

export const loginAPI=async(reqBody)=>{
    return await commonApi("POST",`${SERVER_URL}/login`,reqBody)
}

export const uploadApi=async(reqBody,reqHeader)=>{
    return await commonApi("POST",`${SERVER_URL}/projects`,reqBody,reqHeader)
}

export const getHomeProjectApi=async()=>{
    return await commonApi("GET",`${SERVER_URL}/get-homeprojects`,"")
}

export const getAllProjectsApi=async(reqHeader,search)=>{
    return await commonApi("GET",`${SERVER_URL}/get-allprojects?search=${search}`,{},reqHeader)
}

export const getUserAddedProjectsApi=async(reqHeader)=>{
    return await commonApi("GET",`${SERVER_URL}/get-userprojects`,"",reqHeader)
}

export const updateUserAddedProjectApi=async(id,reqBody,reqHeader)=>{
    return await commonApi("PUT",`${SERVER_URL}/edit/project/${id}`,reqBody,reqHeader)
}

export const deleteUserProjectApi=async(id,reqHeader)=>{
    return await commonApi("DELETE",`${SERVER_URL}/delete-project/${id}`,{},reqHeader)
}

export const editProfile=async(reqBody,reqHeader)=>{
    return await commonApi("PUT",`${SERVER_URL}/edit-profile`,reqBody,reqHeader)

}