import React, { useEffect, useState } from 'react'
import Cards from '../Components/Cards';
import { Link, useNavigate } from 'react-router-dom';
import { Row,Col } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import { getHomeProjectApi } from '../services/allAPI.JS';
import { toast } from 'react-toastify';

function Home() {
  const navigate=useNavigate()
const [projects,setProject]=useState([])
  useEffect(() => {
    getHomeProjects()
   
  }, [])


  const getHomeProjects=async()=>{
    try {

      const result=await getHomeProjectApi()
      setProject(result.data)

      
      
    } catch (error) {
      console.log(error);
      
    }
  }

  const handleProject=()=>{
    if(sessionStorage.getItem("token")){
      navigate('/projects')
      
    }
    else{
      toast.warning('please login to get full access to the projects')
      navigate('/login')
      
    }
  }
  
  
    return (
    
        <div style={{ minHeight: "220vh", backgroundColor: "#efe1fc" }}>
  <div className="d-flex align-items-center">
    <div className="container ps-5" style={{ paddingTop: "100px" }}>
      <div className="row align-items-center p-2">
        {/* Text Content */}
        <div
          className="col-lg-6 col-md-12 text-center text-lg-start"
          style={{ fontFamily: "Plus Jakarta Sans" }}
        >
          <h1
            className="text-gradient fw-bold m-0 display-3"
            style={{ wordBreak: "break-word" }}
          >
            CodeStash <span className="fw-light fs-2">a stash</span>
          </h1>
          <h5 className="text-gradient fw-light fs-3 mb-3">for your code</h5>
          <p className="fw-light mb-4 px-2 px-lg-0">
            One top destination for all software development projects, where
            users can add and manage their projects — as well as access all
            projects available on our website. What are you waiting for!
          </p>
        {  sessionStorage.getItem("token")?
           <Link to={'/dashboard'}> <button className="btn btn-info px-4 py-3 rounded" style={{ backgroundColor: "#1e30f3" }}>
            Manage Your Projects
          </button></Link>:
           <Link to={'/login'}> <button className="btn btn-info px-4 py-3 rounded" style={{ backgroundColor: "#1e30f3" }}>
            Start To Explore
          </button></Link>
        }
        </div>

        {/* Image */}
        <div className="col-lg-6 col-md-12 text-center mt-5 mt-lg-0">
          <img
            src="https://i.postimg.cc/sx1BJ1YJ/c8a20846-b40e-4231-ae7c-b8b094fd583a.png"
            className="img-fluid"
            style={{ borderRadius: "20px", maxWidth: "350px" }}
            alt="Hero"
          />
        </div>
      </div>
    </div>
  </div>

  <div  style={{ fontFamily: "Plus Jakarta Sans" ,marginTop:'150px'}} > 
    <h1 className='text-center text-gradient fw-bold'>Explore Our Project</h1>
    
         {
          projects.length>0?
           <marquee behavior="" direction="" >
            <div className='d-flex'>
              <div className='d-flex ms-4'>
                {
                  projects.map(pro=>(
                    <Cards projectDetails={pro}/>
                  ))
                }

              </div>

            </div>

            </marquee>

          
          : <h3>No Projects Found</h3>
         }

    
    <div className='text-center'>
      <p onClick={()=>handleProject()}>click here to view more projects</p>
    </div>
     
  </div>
  <div className='container  text-gradient d-flex align-items-center justify-content-center flex-column mt-5'  style={{ fontFamily: "Plus Jakarta Sans",marginTop:'150px' }}>
   <h1 className='text-center fw-bold'>Our Testimonial</h1>
   <Row className='d-flex align-items-center justify-content-center mt-4 '>
     <Col lg={4} md={4} sm={12}>
      <Card style={{ width: '18rem' }}>
     
      <Card.Body>
        <Card.Title>
          <div className='text-center text-info'>
            <img src="https://bottomlinebenefits.org/wp-content/uploads/2016/03/testimonial-circle-.png" width={100} alt="" /> <br />
            <span className='text-gradient'>Phoebe Buffay</span>
          </div>
        </Card.Title>
        <Card.Text className='text-gradient text-center'>
          <i class="fa-solid fa-star" style={{color: "#FFD43B;"}}></i>
           <i class="fa-solid fa-star" style={{color: "#FFD43B;"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B;"}}></i>
             <i class="fa-solid fa-star" style={{color: "#FFD43B;"}}></i>
        <p>   Some quick example text to build on the card title and make up the
          bulk of the card's content.</p>
        </Card.Text>
        
      </Card.Body>
    </Card>
    </Col>
      <Col lg={4} md={4} sm={12}>
      <Card style={{ width: '18rem' }}>
     
      <Card.Body>
        <Card.Title>
          <div className='text-center text-info'>
            <img src="https://career-tree.in/wp-content/uploads/2019/10/Z-Headshot-circle-2-300x300.png" width={90} alt="" /> <br />
            <span className='text-gradient'>James Anderson</span>
          </div>
        </Card.Title>
        <Card.Text className='text-gradient text-center'>
          <i class="fa-solid fa-star" style={{color: "#FFD43B;"}}></i>
           <i class="fa-solid fa-star" style={{color: "#FFD43B;"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B;"}}></i>
             <i class="fa-solid fa-star" style={{color: "#FFD43B;"}}></i>
        <p>   Some quick example text to build on the card title and make up the
          bulk of the card's content.</p>
        </Card.Text>
        
      </Card.Body>
    </Card>
    </Col>
      <Col lg={4} md={4} sm={12}>
      <Card style={{ width: '18rem' }}>
     
      <Card.Body>
        <Card.Title>
          <div className='text-center text-info'>
            <img src="https://cdn.who.int/media/images/default-source/people-and-partners/who-staff/asantesana-kamuyango-circle.png?sfvrsn=4efc933c_3" width={90} alt="" /> <br />
            <span className='text-gradient'>Charlotte Flair</span>
          </div>
        </Card.Title>
        <Card.Text className='text-gradient text-center'>
          <i class="fa-solid fa-star" style={{color: "#FFD43B;"}}></i>
           <i class="fa-solid fa-star" style={{color: "#FFD43B;"}}></i>
            <i class="fa-solid fa-star" style={{color: "#FFD43B;"}}></i>
             <i class="fa-solid fa-star" style={{color: "#FFD43B;"}}></i>
        <p>   Some quick example text to build on the card title and make up the
          bulk of the card's content.</p>
        </Card.Text>
        
      </Card.Body>
    </Card>
    </Col>
   </Row>
  </div >
</div>
    )
}

export default Home