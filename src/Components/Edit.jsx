import React, { useContext, useEffect, useState } from 'react'
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form'
import SERVER_URL from '../services/serverUrl';
import { updateUserAddedProjectApi } from '../services/allAPI.JS';
import { editResponseContext } from '../context/ContextAPI';




function Edit({projects}) {
    
     const [invalidFile,setInvalidFile]=useState(false)
     const{setUpdateResponse}=useContext(editResponseContext)
     
     
    
        const[projectDetails,setProjectDetails]=useState({id:projects._id,projectTitle:projects.projectTitle,languages:projects.languages,gitHubLink:projects.gitHubLink,webSiteLink:projects.webSiteLink,projectOverView:projects.projectOverView,projectImg:""})
        console.log(projectDetails);
        const[preview,setPreview]=useState("")

        useEffect(() => {
              if(projectDetails.projectImg.type=="image/png" || projectDetails.projectImg.type=="image/jpg" || projectDetails.projectImg.type=="image/jpeg" ){
                setInvalidFile(true)
                setPreview(URL.createObjectURL(projectDetails.projectImg))
        
              }
              else{
                setInvalidFile(false)
                setProjectDetails({...projectDetails,projectImg:""})
                setPreview('')
              }
            }, [projectDetails.projectImg])
        
    
    
     const [show, setShow] = useState(false);
    
        const handleClose = () => {
            setShow(false);
        setProjectDetails({id:projects._id,projectTitle:projects.projectTitle,languages:projects.languages,gitHubLink:projects.gitHubLink,webSiteLink:projects.webSiteLink,projectOverView:projects.projectOverView,projectImg:""})}

        const handleShow = () => {
           setProjectDetails({id:projects._id,projectTitle:projects.projectTitle,languages:projects.languages,gitHubLink:projects.gitHubLink,webSiteLink:projects.webSiteLink,projectOverView:projects.projectOverView,projectImg:""})
          setShow(true);
          
        }

 const handleUpdate=async()=>{
        const{projectTitle,languages,gitHubLink,webSiteLink,projectOverView,projectImg}=projectDetails

        if(projectTitle&&languages&&gitHubLink&&webSiteLink&&projectOverView){
           
                
                // reqBody
                const reqBody=new FormData()

                reqBody.append("projectTitle",projectTitle)
                reqBody.append("languages",languages)
                reqBody.append("gitHubLink",gitHubLink)
                reqBody.append("webSiteLink",webSiteLink)
                reqBody.append("projectOverView",projectOverView)
                preview?reqBody.append("projectImg",projectImg):reqBody.append("projectImg",projects.projectImg)

                const token=sessionStorage.getItem("token")
               
                
               
                if(token){
                     const reqHeader={
                        "content-type":preview?"multipart/formdata":"application/json",
                        "authorization":`Bearer ${token}`
                    
                }

                  // api call

                  try {

                    const result=await updateUserAddedProjectApi(projectDetails.id,reqBody,reqHeader)
                    console.log(result);
                    if(result.status==200){
                        setUpdateResponse(result)
                        handleClose()
                    }
                    
                    
                  } catch (error) {
                    console.log(error);
                    
                    
                  }
                
            }           
              
                
          
        }
        else{
            toast.warning("enter the field completely")
        }
    }
        
    
  return (
    <div>
          <i  onClick={()=>handleShow()} class="fa-solid fa-pen-to-square text-gradient"></i>
            <Modal size='lg' show={show} onHide={handleClose} className='text-dark custom-modal text-dark rounded'  style={{ fontFamily: "Plus Jakarta Sans" }}>
                <Modal.Header closeButton>
                    <Modal.Title className='text-gradient fw-bold'  style={{fontFamily:"Plus Jakarta Sans"}}>Project Details</Modal.Title>
                </Modal.Header>
                <Modal.Body className='bg-dark'>
                    <div className="row p-3">
                        <div className="col-lg-3">
                            <label>
                                
                                <img  width={140} src={preview?preview:`${SERVER_URL}/uploads/${projects.projectImg}`} alt="" srcset="" />
                                <input  onChange={(e)=>setProjectDetails({...projectDetails,projectImg:e.target.files[0]})} type="file" style={{display:"none"}} />
                            </label>
                         { !invalidFile &&
                               <p className='text-danger'>*Upload only jpg/jpeg/png files </p>
                         }

                        </div>
                        <div className="col-lg-9" >
                            <input value={projectDetails.projectTitle} onChange={(e)=>setProjectDetails({...projectDetails,projectTitle:e.target.value})} type="text" className='form-control mb-2 rounded' placeholder='project title' />
                            <input value={projectDetails.languages} onChange={(e)=>setProjectDetails({...projectDetails,languages:e.target.value})} type="text" className='form-control mb-2 rounded' placeholder='languages used' />
                            <input value={projectDetails.gitHubLink} onChange={(e)=>setProjectDetails({...projectDetails,gitHubLink:e.target.value})} type="text" className='form-control mb-2 rounded' placeholder='project github link' />
                            <input value={projectDetails.webSiteLink} onChange={(e)=>setProjectDetails({...projectDetails,webSiteLink:e.target.value})} type="text" className='form-control mb-2 rounded' placeholder='project website link' />


                        </div>
                        <input value={projectDetails.projectOverView} onChange={(e)=>setProjectDetails({...projectDetails,projectOverView:e.target.value})} type="text" className='form-control rounded' placeholder='project overview' />
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button className='rounded' variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button className='rounded' variant="primary" onClick={()=>handleUpdate()}>
                        Update
                    </Button>
                </Modal.Footer>
            </Modal>
    </div>
  )
}

export default Edit