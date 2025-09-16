import React, { useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Collapse from 'react-bootstrap/Collapse';
import SERVER_URL from '../services/serverUrl';
import { toast } from 'react-toastify'
import { editProfile } from '../services/allAPI.JS';
function Profile() {
  const [open, setOpen] = useState(false);
 const[userDetail,setuserDetails]=useState({username:"",email:"",password:"",profilePic:"",github:"",linkedIn:""})
  const [existingImg,setexistingImg]=useState("")
  const[preview,setPreview]=useState("")

 useEffect(() => {

   if(sessionStorage.getItem("user")){
    const userDetails=JSON.parse(sessionStorage.getItem("user"))
   setuserDetails({...userDetail,username:userDetails.username,password:userDetails.password,email:userDetails.email,github:userDetails.github,linkedIn:userDetails.linkedIn})
   setexistingImg(userDetails.profilePic)
   }
  
 }, [open])

 useEffect(() => {
  if(userDetail.profilePic){
    setPreview(URL.createObjectURL(userDetail.profilePic))

  }
  else{
    setPreview("")
  }
   

 }, [userDetail.profilePic])
 
 const handleUpdate=async()=>{

  const{username,password,email,github,linkedIn,profilePic}=userDetail

  if(github&&linkedIn){
    // api call

    const reqBody=new FormData()
    reqBody.append("username",username)
    reqBody.append("email",email)
    reqBody.append("password",password)
    reqBody.append("github",github)
    reqBody.append("linkedIn",linkedIn)
    preview?reqBody.append("profilePic",profilePic):reqBody.append("profilePic",existingImg)

    const token=sessionStorage.getItem("token")

    if(token){

      const reqHeader={
          "content-type":preview?"multipart/formdata":"application/json",
          "authorization":`Bearer ${token}`

      }
  try {
      const result=await editProfile(reqBody,reqHeader)
      console.log(result);
      if(result.status==200){
        setOpen(!open)
        sessionStorage.setItem("user",JSON.stringify(result.data))
      }
    
  } catch (error) {
    console.log(error);
    
    
  }
      

    }

  }
  else{
    toast.warning("please fill the field completely")

  }
  
 }
  
  return (
    <div>
      <div className='d-flex align-items-center justify-content-between'>
        <h5 style={{ fontFamily: "Montserrat" }} className='text-gradient fw-bold'>Profile</h5>

        <Button className='text-center' style={{ borderRadius: "50%",height:"45px",width:"45px" }}
          onClick={() => setOpen(!open)}
          aria-controls="example-collapse-text"
          aria-expanded={open}

        >
          <i class="fa-solid fa-angles-down"></i>
        </Button>
      </div>
      <div style={{ minHeight: '150px' }}>
        <Collapse in={open} dimension="width">
          <div id="example-collapse-text">
            <Card body style={{ width: '400px' }} className='shadow mt-3'>
              <div className='d-flex align-items-center justify-content-center flex-column'>
               <label>
                <input onChange={(e)=>setuserDetails({...userDetail,profilePic:e.target.files[0]})} type="file" style={{display:'none'}} />
                 {
                  existingImg?
                   <img src={preview?preview:`${SERVER_URL}/uploads/${existingImg}`} width={100} alt="" />:
                   <img src={preview?preview:"https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.nicepng.com%2Fourpic%2Fu2r5a9o0y3o0o0t4_get-beyond-the-usual-suspects-profile-pic-icon%2F&psig=AOvVaw2ElDf28OoxAL6IG_F-AAx_&ust=1757581759509000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCOimtbLszY8DFQAAAAAdAAAAABAE"} alt="" />
                }
               </label>
               
                <input value={userDetail.github} type="text" placeholder='GitHub Link' onChange={(e)=>setuserDetails({...userDetail,github:e.target.value})} className='form-control mb-2 rounded' />
                <input value={userDetail.linkedIn} onChange={(e)=>setuserDetails({...userDetail,linkedIn:e.target.value})} type="text" placeholder='LinkedIn Link' className='form-control mb-4 rounded' />
                <button className='btn btn-primary w-100 rounded  ' onClick={()=>handleUpdate()} >Update Profile</button>

              </div>
            </Card>
          </div>
        </Collapse>
      </div>
    </div>
  )
}

export default Profile