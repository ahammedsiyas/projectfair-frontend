import React, { useContext, useEffect, useState } from 'react'
import Add from './Add'
import Edit from './Edit'
import { getUserAddedProjectsApi } from '../services/allAPI.JS'
import { editResponseContext } from '../context/ContextAPI'
import { deleteUserProjectApi } from '../services/allAPI.JS'
import { toast } from 'react-toastify'


function View() {
  const{addResponse,updateResponse}=useContext(editResponseContext)
 
  

  const[userProjects,setUserProjects]=useState([])

  useEffect(() => {
    getUserProjects()
  
  }, [addResponse,updateResponse])
  

  const getUserProjects=async()=>{
    const token=sessionStorage.getItem("token")
    if(token){
      const reqHeader={
        "content-type":"application/json",
        "authorization":`Bearer ${token}`
      }
      try {
        const result=await getUserAddedProjectsApi(reqHeader)
        console.log("user",result);
        if(result.status==200){
          setUserProjects(result.data)
        }
        
        
        
      } catch (error) {

        console.log(error);
        
        
      }
    }
  }

  const handleDelete=async(id)=>{

    const token=sessionStorage.getItem("token")
    if(token){
       const reqHeader={
        "content-type":"application/json",
        "authorization":`Bearer ${token}`
      }

      try {
        const result= await deleteUserProjectApi(id,reqHeader)
        console.log(result);
        if(result.status==200){
          toast.success('project deleted')
          getUserProjects()
          

        }
        
        
      } catch (error) {
        console.log(error);
        
        
      }

    }

  }
  

  return (
    <>

      <div className='d-flex align-items-center justify-content-between'>
  <h5 className='text-gradient fw-bold' style={{ fontFamily: "Montserrat" }}>All Projects</h5>
  <Add/>
 
      </div>
  {
    userProjects.length>0?
    userProjects.map((projects)=>(
           <div className='border border-3 rounded d-flex align-items-center justify-content-between p-2 border-primary mt-3' >
   <h6 className='text-gradient fw-md'   style={{ fontFamily: "Montserrat" }}>{projects.projectTitle}</h6>
   <div className='d-flex align-items-center justify-content-between'>
    <Edit projects={projects}/>
    <i className="fa-brands fa-github text-gradient  ms-2 "></i>
    <button className='btn' onClick={()=>handleDelete(projects._id)}><i className="fa-solid fa-trash fa-sm  text-danger"></i></button>
   </div>
  </div>
    )):
    <p>no user added projects</p>
  }
    </>
  )
}

export default View