import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import UseEffectHook from './Use_Effect_Folder/UseEffect'
import Counter from './Counter_Folder/Counter'

const App = () => {
    return (
        <div>
            <BrowserRouter>
                <Routes>
                     <Route path="/UseEffect" element={<UseEffectHook/>} />
                     <Route path='/counter' element={<Counter/>} />
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App
