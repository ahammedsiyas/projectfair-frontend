import React, { useState } from 'react'
import Header from '../Components/Header'
import { Col, Row } from 'react-bootstrap'
import View from '../Components/View'
import Profile from '../Components/Profile'
import { useEffect } from 'react'

function DashBoard() {
  const [username,setUserName]=useState("")

  useEffect(() => {
  if(sessionStorage.getItem("user")){
    setUserName(JSON.parse(sessionStorage.getItem("user")).username)
  }
  else{
    setUserName("")
  }
  }, [])
  console.log(username);
  
  


 
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#efe1fc" }}>
      <Header/>
      <div className='container p-3'>

        <Row>
          <h2 className='fw-bold text-gradient p-2' style={{ fontFamily: "Montserrat" }}>Welcome <span className='text-gradient'>{username}</span></h2>
          <hr />
          <Col lg={8}>
          <View/>
          </Col>
          <Col lg={4}>
          <Profile/>
          </Col>
        </Row>

      </div>
    </div>
  )
}

export default DashBoard