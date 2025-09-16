import React, { useContext } from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { useNavigate } from 'react-router-dom';
import { tokenAuthContext } from '../context/ContextAPI';


function Header() {
  const navigate=useNavigate()
  const{islogin,setisLogin}=useContext(tokenAuthContext)
  const handleLogout=()=>{
    sessionStorage.clear()
    setisLogin(false)
    navigate('/')
    
  }
  return (
    <div> 
        <Navbar className=" rounded " style={{backdropFilter:"blur(10px)", backgroundColor:' rgba(79, 10, 163, 0.1)', WebkitBackdropFilter: "blur(60px)"}}>
        <Container>
          <Navbar.Brand href="#home" style={{ fontFamily: "Plus Jakarta Sans" }} className='text-gradient fw-bold fs-3'>
            
           CodeStash
          </Navbar.Brand>
          <button onClick={()=>handleLogout()} className='btn btn-primary rounded text-gradient'>Logout</button>
        </Container>
      </Navbar>

    </div>
  )
}

export default Header