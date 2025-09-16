import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
<div  style={{backgroundColor: "rgba(0, 0, 0, 0.1)", 
  backdropFilter: "blur(60px)",
  WebkitBackdropFilter: "blur(60px)"}}>
     <div className='container'>
 <div className="row p-5 text-gradient "style={{fontFamily: "Plus Jakarta Sans"} }>
        <div className="col-lg-5">
            <h3  style={{ fontFamily: "Plus Jakarta Sans" }} className='fw-bold' > CodeStash</h3>
              <p className='text-info'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima fuga eum dolore quas cumque nemo nesciunt! Fuga dolor beatae exercitationem pariatur repudiandae recusandae ipsa incidunt repellendus ipsam nobis. Dolore, unde.</p>
        </div>
        <div className="col-lg-2 text-info">
            <h5 className='text-info'>Links</h5>
       <Link className='text-info text-decoration-none' to={'/'} >Landing</Link>
       <br />
       <Link className='text-info text-decoration-none' to={'/dashboard'}>DashBoard</Link>
       <br />
        <Link className='text-info text-decoration-none' to={'/projects'}>Projects</Link>
        </div>
        <div className="col-lg-2">
                  <h5 className='text-info'>Guides</h5>
       <Link className='text-info text-decoration-none' to={'/'}>React</Link>
       <br />
       <Link className='text-info text-decoration-none' to={'/dashboard'}>React-Bootstrap</Link>
       <br />
        <Link className='text-info text-decoration-none' to={'/projects'}>React-Router</Link>
        </div>
        <div className="col-lg-3">
            <h5 className='text-info'>Contact Us</h5>
            <div className='d-flex align-items-center justify-content-center'>
                <input type="text" className='form-control border border-2' placeholder='enter email'  />
                <button className='btn border border-2 text-gradient ms-2'><i class="fa-solid fa-arrow-right"></i></button>

            </div>
            <div className='mt-2 m-2 text-info'>
                <i className="mt-3 fa-brands fa-twitter fa-xl ">

                </i>
                <i className="mt-3 fa-brands fa-github fa-xl ms-3">

                </i>
                <i className="mt-3 fa-brands fa-facebook fa-xl ms-3">

                </i>
                <i className="mt-3 fa-brands fa-instagram fa-xl ms-3">

                </i>
                <i className="mt-3 fa-brands fa-linkedin fa-xl ms-3">

                </i>
              
            </div>
        </div>
    </div>
   </div>
</div>
    </>

  
  )
}

export default Footer