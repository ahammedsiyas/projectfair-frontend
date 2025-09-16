import React, { createContext, useContext, useEffect, useState } from 'react'


export const addResponseContext=createContext()
export const editResponseContext=createContext()
export const tokenAuthContext=createContext()

function ContextAPI({children}) {
    const[addResponse,setAddResponse]=useState({})
    const[updateResponse,setUpdateResponse]=useState({})
    const[islogin,setisLogin]=useState(sessionStorage.getItem('token'))


    
    
  return (
    <>
   <tokenAuthContext.Provider value={{islogin,setisLogin}}>
     <editResponseContext.Provider value={{updateResponse,setUpdateResponse}}>
    <addResponseContext.Provider value={{addResponse,setAddResponse}}>{children}</addResponseContext.Provider>
    </editResponseContext.Provider>
   </tokenAuthContext.Provider>
    </>
  )
}

export default ContextAPI