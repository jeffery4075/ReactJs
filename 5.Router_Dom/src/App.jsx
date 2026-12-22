// import Counter from './Counter.jsx'
// import ButtonTask from "./Button_task.jsx"
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import About from './Link/About.jsx'
import Home from './Link/Home.jsx'
import Navbar from './Link/Navbar.jsx'


function App(){
  return(
    <>
      <BrowserRouter>
      <Routes>
        {/* <Route path="/" element = {<ButtonTask/>} />
        <Route path="/counter" element = {<Counter/>} /> */}
        <Route path="/" element = { <Navbar/>}/>
        <Route path="/Home" element = {<Home/>} />
        <Route path="/About" element = {<About/>} />
      </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App