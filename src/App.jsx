import Timer from './components/Timer'
import './App.css'
import Questions from './components/Questions'
import { useState } from 'react'
import Result from './components/Result'

function App() {
  const[isOver,setisOver]=useState(false)
   const[score,setScore]=useState(0)
   console.log(isOver)

  return (
    <>
     <Timer setisOver={setisOver}/>
     {!isOver ? ( <Questions setisOver={setisOver} setScore={setScore}/>):(<Result score={score}/>)}
    
    </>
  )
}

export default App
