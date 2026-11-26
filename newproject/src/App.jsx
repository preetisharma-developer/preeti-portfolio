import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Service from './Service'
import Navbar from './navbar'
import Signup from './Signup'
import Login from './Login'


function App() {
  return (
    <div>

      <>

      <Navbar/>
  
      </>
      
      


      <Routes>
<Route path='/Signup' element={<Signup/>}/>

<Route path='/login' element={<Login/>}/>


        
<Route path='/home' element={<Home/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/contact' element={<Contact/>}/>
<Route path='/service' element={<Service/>}/>


    </Routes>
    </div>
  )
}

export default App




















// import React from 'react'

// import student from './Data'


// function App() {


//   return (
//     <div>

//   {student.map((item)=>(

// <>
//     <h1>{item.id}</h1>

//     <h1>{item.name}</h1>

// </>

  
// ))} 

//     </div>
//   )
// }

// export default App





























// import React, { useState } from 'react'
// import Box from './Box'
// import Box2 from './Box2'

// function App() {

//   const[name, setName]= useState('')
//   return (
//     <div>
       

//        <h1>{name}</h1>
      
//       <h1>testing App</h1>

//       <Box name={name} setName={setName} />


//       <Box2 name={name}/>
//     </div>
//   )
// }

// export default App
