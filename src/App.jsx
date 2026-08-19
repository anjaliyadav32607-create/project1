import React from 'react'
import About from './About'
import Home from './Home'
import Course from './Course'
import './Box.css'
import {Route,Routes,Link} from 'react-router-dom'

const App = () => {
  return (
    <div>
      <div className='a'>
      <Link to='/'>Home</Link>
      <Link to='/about'>About</Link>
      <Link to='/course'>Course</Link>
      </div>
      <div className='b'>
      <Routes>
        <Route  path='/' element={<Home></Home>}></Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path='/course' element={<Course></Course>}></Route>
      </Routes>
      </div>
      
      
      
    </div>
  )
}

export default App
