import React from 'react'

import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { Col, Row } from 'react-bootstrap';
import SERVER_URL from '../services/serverUrl';
// import { Row,Col } from 'react-bootstrap';
function Cards({projectDetails}) {
  console.log("cards",projectDetails);
  
     const [show, setShow] = useState(false);
     console.log(projectDetails);
     

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <div>
          <Card onClick={()=>handleShow()} style={{ width: '18rem',backdropFilter:'blur(30px)' }} className='mt-5 border border-2 border-primary'>
      <Card.Img variant="top" src={`${SERVER_URL}/uploads/${projectDetails?.projectImg}`} />
      <Card.Body >
        <Card.Title  style={{ fontFamily: "Plus Jakarta Sans" }} className='fw-bold text-gradient'>{projectDetails?.projectTitle}</Card.Title>
        <Card.Text>
        
        </Card.Text>
        
      </Card.Body>
    </Card>
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title  style={{ fontFamily: "Plus Jakarta Sans" }} className='fw-bold text-gradient'>Project Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
       <Row>
        <Col lg={6} md={6} sm={12}>
        <img src={`${SERVER_URL}/uploads/${projectDetails?.projectImg}`} width={200} alt="" />
        </Col>
          <Col lg={6} md={6} sm={12}  style={{ fontFamily: "Plus Jakarta Sans" }} className='text-gradient'>
        <h5 className='fw-bold'>Recipe App</h5>

        <h6>{projectDetails?.languages}</h6>
        <h6>{projectDetails?.projectOverView}</h6>
        </Col>
       </Row>
       <div className='mt-3'>
        <a href={projectDetails?.gitHubLink} className='btn btn-secondary me-2 text-gradient'><i class="fa-brands fa-github"></i></a>
       <a href={projectDetails?.webSiteLink} className='btn btn-secondary text-gradient'><i class="fa-solid fa-link"></i></a>
       </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary">Understood</Button>
        </Modal.Footer>
      </Modal>
    
    </div>
  )
}

export default Cards