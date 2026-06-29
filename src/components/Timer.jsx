import React, { useEffect } from 'react'
import react,{useState} from "react"
const Timer = ({setisOver}) => {
    const [leftTime,setTimeLeft]=useState(10);
    const [displayTime,setdisplayTime]=useState('')
    useEffect(()=>{
        let intervalId=setInterval(()=>{
            setTimeLeft(prev=>{
              if(prev<=0){
                clearInterval(intervalId)
                
                return 0;
              }
              return prev-1
            })
        },1000);
          //left time logic
        return()=>{
            clearInterval(intervalId)
        }

    },[])
    //Time format logic
    useEffect(()=>{
      if(leftTime===0){
        setisOver(true);
      }
      let formatedTime=(`${(Math.floor(leftTime/60)).toString().padStart(2,0) }: ${(leftTime%60).toString().padStart(2,0)}sec`)
      setdisplayTime(formatedTime)
    },[leftTime])


  return (
    <>
    <h1 className='flex items-center justify-center font-bold text-2xl mt-29'> Letf Time🕐:{displayTime}</h1>
    </>
  )
}

export default Timer
