import React, { useContext } from 'react'
import { useState } from 'react';
import { Row, Col } from 'react-bootstrap'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { Link, useNavigate } from 'react-router-dom';
  import { toast } from 'react-toastify';
import { registerAPI } from '../services/allAPI.JS';
import { loginAPI } from '../services/allAPI.JS';
import Spinner from 'react-bootstrap/Spinner';
import { tokenAuthContext } from '../context/ContextAPI';


function Auth({insideRegister}) {
  const [userDetails,setUserDetails]=useState({username:"",email:"",password:""})
  console.log(userDetails);
  const[isLogin,setLogin]=useState(false)
  const navigate=useNavigate()
  const{islogin,setisLogin}=useContext(tokenAuthContext)

  
  const handleRegister=async()=>{
    const {username,email,password}=userDetails
    if(username&&email&&password){
   try {
    
       // api call
      const result=await registerAPI(userDetails)
      console.log(result);
      if(result.status==200){
        toast.success(`Welcome ${result.data.username}...Please login to explore more`)
        navigate('/login')
        setUserDetails({username:"",email:"",password:""})
      }
      if(result.status==406){
         toast.error(result.response.data)
        setUserDetails({username:"",email:"",password:""})
 

      }
   } catch (error) {
    console.log(error);
    
    
   }
      
    }
    else{
      toast.warning("enter the field completely")

    }
  }

  const handleLogin= async()=>{

    if(userDetails.email&& userDetails.password){
      //  api call
      try {

        const result=await loginAPI(userDetails)
        console.log(result);
        if(result.status==200){
          setisLogin(true)
          setLogin(true)
          toast.success("logined successfuly")
          sessionStorage.setItem("user",JSON.stringify(result.data.user))
          sessionStorage.setItem("token",result.data.token)
        setTimeout(() => {
            setUserDetails({username:"",email:"",password:""})
          navigate('/')
          setLogin(false)
        }, 2000);
        }
        else if(result.status==404){
          toast.warning(result.response.data)
          setUserDetails({username:"",email:"",password:""})
        }
        
        
      } catch (error) {
        console.log(error);
        
      }
    }
    else{
      toast.warning("enter email and password")
    }

  }
    return (
        <div style={{ minHeight: "100vh",backgroundImage:"url('https://i.postimg.cc/NFBHbVLf/6028823.jpg",backgroundPosition:"center",backgroundSize:'cover' ,backgroundRepeat:"no-repeat" }}   >
          <div className='container ' style={{minHeight: "100vh"}}>
          <div className='row d-flex align-items-center justify-content-center' >
              <div className='col-lg-4 border border-2 border-primary text-center p-4 rounded ' style={{backdropFilter:"blur(10px)", backgroundColor:' rgba(79, 10, 163, 0.1)', WebkitBackdropFilter: "blur(60px)",marginTop:"130px"}}>
                 <h1 className='text-gradient fw-bold'>CodeStash</h1>
                    <p className='text-gradient '>Sign Up to your account</p>
                    <Form style={{fontFamily:"Plus Jakarta Sans"}} className='fw-light'>
                      {
                        insideRegister&&
                              <FloatingLabel
                            controlId="floatingInput"
                            label="User Name"
                            className="mb-3 "
                        >
                            <Form.Control value={userDetails.username} onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})} type="text" placeholder="name@example.com" className='blur-input'  />
                             </FloatingLabel>
                      }
                       
                        <FloatingLabel
                            controlId="floatingInput"
                            label="Email address"
                            className="mb-3 "
                        >
                            <Form.Control value={userDetails.email} onChange={(e)=>setUserDetails({...userDetails,email:e.target.value})} type="email" placeholder="name@example.com" className='blur-input'  />
                        </FloatingLabel>
                        <FloatingLabel controlId="floatingPassword" label="Password">
                            <Form.Control value={userDetails.password} onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})} type="password" placeholder="Password" className='blur-input' />
                        </FloatingLabel>
                       
                    </Form>
                    <div >
                         {
                            insideRegister?<button onClick={()=>handleRegister()} className='btn btn-primary w-100 mt-4  rounded' style={{height:'50px'}}>Sign Up</button>:<button className='btn btn-primary w-100 mt-4  rounded' style={{height:'50px'}} onClick={()=>handleLogin()}>{isLogin ? <Spinner animation="border" variant="primary" />:"Sign In" }</button>
                         }
                         <div className='mt-3'>
                           {
                            insideRegister ? <span className='text-white'>Already have an account?<Link to={'/login'}>Login</Link></span> :   <span className='text-white'>Don't have an account?<Link to={'/register'}>Register</Link></span>
                           }
                         </div>
                    </div>

              </div>
          </div>
          </div>
        </div>
    )
}

export default Auth