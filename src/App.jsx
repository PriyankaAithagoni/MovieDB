import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './App.css'
import GetMovie from './GetMovie'
import SpecificMovie from './SpecificMovie'
import { createContext } from 'react'


let App=()=>{
  
  return (
  <BrowserRouter>
  <Routes>
   <Route path="/" element={<GetMovie/>}/>
   <Route path="/movie" element={<SpecificMovie/>}/>
  </Routes>
  </BrowserRouter>
  
  )
}

export default App
export {data,data1}

// https://api.themoviedb.org/3/trending/all/day?&api_key=43d06984af2fec79e1ef5baa3b7a851a&language=en-US