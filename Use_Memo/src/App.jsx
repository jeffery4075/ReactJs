import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Use_Memo from '../ClassWork/Use_Memo'




const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/count' element = {<Use_Memo/>} />
        </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App
