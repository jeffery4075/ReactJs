// import Counter from './Counter.jsx'
// import ButtonTask from "./Button_task.jsx"
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import About from './Link/About.jsx'
import Home from './Link/Home.jsx'
import Navbar from './Link/Navbar.jsx'
import UseNavigateHook from './Use_Navigate/UseNavigateHook.jsx'
import UseParamsHook from './Use_Param/UseParamsHook.jsx'
import NestedRouting from './Nested_Routing/NestedRouting.jsx'


function App(){
  return(
    <>
      <BrowserRouter>
      <Routes>
        {/* <Route path="/" element = {<ButtonTask/>} />
        <Route path="/counter" element = {<Counter/>} /> */}
        <Route path="/" element = { <Navbar/>}/>
        {/* <Route path="/Home" element = {<Home/>} />
        <Route path="/About" element = {<About/>} /> */}
        <Route path='/UseNavigateHook' element = {<UseNavigateHook/>} />
        <Route path='/dynamic/:id' element = {<UseParamsHook/>} />

        <Route path='/navbar' element={<NestedRouting/>}>
          {/* <Route path='Home' element={<Home/>}/> */}
          <Route index element= {<Home/>} />
          <Route path='About' element={<About/>}/>
          
        </Route>
      </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App