import React, { useEffect, useState } from 'react'
import Cards from '../Components/Cards'
import Header from '../Components/Header'
import { getAllProjectsApi } from '../services/allAPI.JS'


function Projects() {
  const[allProjects,setAllProjects]=useState([])
  console.log(allProjects);
  const[search,setSearch]=useState("")

  useEffect(() => {
    getAllProjects()
  }, [search])

  const getAllProjects=async()=>{
  const token=sessionStorage.getItem("token")
  if(token){
    const reqHeader={
      "content-type":"application/json",
      "authorization":`Bearer ${token}`
    }
      try {
      const result=await getAllProjectsApi(reqHeader,search)
      console.log(result);
      if(result.status==200){
        setAllProjects(result.data)
      }
      
      
    } catch (error) {
      console.log(error);
      
    }
  }
  }
  
  return (
    <div >
      <div style={{ minHeight: "100vh", backgroundColor: "#efe1fc" }}>
        <Header/>
        <div className='container'>
          <div className='mt-4 d-flex align-items-center justify-content-between'>
            <h3 className='text-gradient fw-bold' style={{fontFamily:"Montserrat"}}>All Projects</h3>
            <input value={search} onChange={(e)=>setSearch(e.target.value)} type="text" placeholder='search by language' className='form-control rounded w-50 shadow border-primary' style={{height:"40px"}} />

          </div>
          <hr />
          {
            allProjects.length>0?
           allProjects.map((allProjects)=>(
            <Cards projectDetails={allProjects}/>
           )):
           <p>No Projects</p>
          }

        </div>
      </div>
    </div>
  )
}

export default Projects