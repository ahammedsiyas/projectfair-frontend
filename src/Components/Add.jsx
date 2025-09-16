import React, { useContext, useEffect, useState } from 'react'
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form'
import { toast } from 'react-toastify';
import { uploadApi } from '../services/allAPI.JS';
import { addResponseContext } from '../context/ContextAPI';



function Add() {
    const{setAddResponse}=useContext(addResponseContext)
    
     const [invalidFile,setInvalidFile]=useState(false)

    const[projectDetails,setProjectDetails]=useState({projectTitle:"",languages:"",gitHubLink:"",webSiteLink:"",projectOverView:"",projectImg:""})
    console.log(projectDetails);
    const[preview,setPreview]=useState('https://pixsector.com/cache/517d8be6/av5c8336583e291842624.png')

    useEffect(() => {
      if(projectDetails.projectImg.type=="image/png" || projectDetails.projectImg.type=="image/jpg" || projectDetails.projectImg.type=="image/jpeg" ){
        setInvalidFile(true)
        setPreview(URL.createObjectURL(projectDetails.projectImg))

      }
      else{
        setInvalidFile(false)
        setProjectDetails({...projectDetails,projectImg:""})
        setPreview('https://pixsector.com/cache/517d8be6/av5c8336583e291842624.png')
      }
    }, [projectDetails.projectImg])
    
    

    const [show, setShow] = useState(false);

    const handleClose = () => {
         setShow(false);
         setPreview('https://pixsector.com/cache/517d8be6/av5c8336583e291842624.png')

    }
       
    const handleShow = () => setShow(true);
    
    const handleUpload=async()=>{
        const{projectTitle,languages,gitHubLink,webSiteLink,projectOverView,projectImg}=projectDetails

        if(projectTitle&&languages&&gitHubLink&&webSiteLink&&projectOverView&&projectImg){
           
                
                // reqBody
                const reqBody=new FormData()
                reqBody.append("projectTitle",projectTitle)
                reqBody.append("languages",languages)
                reqBody.append("gitHubLink",gitHubLink)
                reqBody.append("webSiteLink",webSiteLink)
                reqBody.append("projectOverView",projectOverView)
                reqBody.append("projectImg",projectImg)

                const token=sessionStorage.getItem("token")
               
                
               
                if(token){
                     const reqHeader={
                        "content-type":"multipart/formdata",
                        "authorization":`Bearer ${token}`
                    
                }

                  // api call
                try {
                    const result = await uploadApi(reqBody,reqHeader)
                    console.log(result);
                    if(result.status==200){
                        handleClose()
                        setAddResponse(result)
                        toast.success("project added successfully")
                    }
                    else{
                        if(result.status==406){
                            toast.error(result.response.data)
                        }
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
            <button onClick={() => handleShow()} className='btn  text-gradient border-2 rounded border-primary fw-bold' style={{ backgroundColor: "#1e30f3",fontFamily:"Montserrat"  }}><i class="fa-solid fa-plus"></i>New Project</button>
            <Modal size='lg' show={show} onHide={handleClose} className='text-dark custom-modal text-dark rounded'  style={{ fontFamily: "Plus Jakarta Sans" }}>
                <Modal.Header closeButton>
                    <Modal.Title className='text-gradient fw-bold'  style={{fontFamily:"Plus Jakarta Sans"}}>Project Details</Modal.Title>
                </Modal.Header>
                <Modal.Body className='bg-dark'>
                    <div className="row p-3">
                        <div className="col-lg-3">
                            <label>
                                
                                <img  width={140} src={preview} alt="" srcset="" />
                                <input onChange={(e)=>setProjectDetails({...projectDetails,projectImg:e.target.files[0]})} type="file" style={{display:"none"}} />
                            </label>
                         { !invalidFile &&
                               <p className='text-danger'>*Upload only jpg/jpeg/png files </p>
                         }

                        </div>
                        <div className="col-lg-9" >
                            <input onChange={(e)=>setProjectDetails({...projectDetails,projectTitle:e.target.value})} type="text" className='form-control mb-2 rounded' placeholder='project title' />
                            <input onChange={(e)=>setProjectDetails({...projectDetails,languages:e.target.value})} type="text" className='form-control mb-2 rounded' placeholder='languages used' />
                            <input onChange={(e)=>setProjectDetails({...projectDetails,gitHubLink:e.target.value})} type="text" className='form-control mb-2 rounded' placeholder='project github link' />
                            <input onChange={(e)=>setProjectDetails({...projectDetails,webSiteLink:e.target.value})} type="text" className='form-control mb-2 rounded' placeholder='project website link' />


                        </div>
                        <input onChange={(e)=>setProjectDetails({...projectDetails,projectOverView:e.target.value})} type="text" className='form-control rounded' placeholder='project overview' />
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button className='rounded' variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button className='rounded' variant="primary" onClick={()=>handleUpload()}>
                        Upload
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    )
}

export default Add