import { useState } from 'react'
import {Route, Routes} from 'react-router-dom'
import Todo from './pages/todo'

function App() {
  

  return (
    <>
    <Routes>
      <Route path='/todo' element={<Todo/>}/>
    </Routes>
    </>
  )
}

export default App
