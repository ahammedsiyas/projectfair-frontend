
import { Navigate, Route,Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import DashBoard from './pages/DashBoard'
import Projects from './pages/Projects'
import Footer from './Components/Footer'
import Auth from './pages/Auth'
  import { ToastContainer} from 'react-toastify';
import { tokenAuthContext } from './context/ContextAPI'
import { useContext } from 'react'


function App() {
  const{islogin}=useContext(tokenAuthContext)
  

  return (
    <>
   <Routes>
    <Route path='/' element={<Home/>}/>
     <Route path='/dashboard' element={islogin?<DashBoard/>:<Navigate to={'/login'}/>}/>
     <Route path='/projects' element={islogin?<Projects/>:<Navigate to={'/login'}/>}/>
     <Route path='/login' element={<Auth/>}/>
       <Route path='/register' insideRegister element={<Auth insideRegister/>}/>

    
   </Routes>
    <Footer/>
    <ToastContainer
position="top-center"
autoClose={5000}
hideProgressBar={false}

closeOnClick={false}

theme="colored"

/>
    </>
  )
}

export default App
