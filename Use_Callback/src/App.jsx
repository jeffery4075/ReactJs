import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import UseCallBackParent from './Use_Callback/UseCallBackParent'





const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/useMemo' element={<UseCallBackParent/>}/>
        </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App
