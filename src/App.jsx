import React, { useState } from 'react'
import Navbar from './component/Navbar'
import Hero from './component/Hero'


const App = () => {
  const [darkmode, setDarkmode] = useState(true)
  return (
    <div >
      <Navbar darkmode={darkmode} setDarkmode={setDarkmode}/>
      <Hero darkmode={darkmode} />
    </div>
  )
}

export default App
