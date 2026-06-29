import React from 'react'

const Result = ({score}) => {
    console.log(score)

  return (
    <div className=' text-2xl font-bold flex items-center justify-center'>
     <h1>Result :</h1> 
     <h1>your score is : {score}</h1>
    </div>
  )
}

export default Result
