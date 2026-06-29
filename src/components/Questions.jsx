import { useState } from "react";
import question from "./Questions.json";

const Questions = ({setisOver,setScore}) => {
  const [currentIndex, setcurrentIndex] = useState(0);



  console.log(question[currentIndex]);
  const handleOptionClick=(selectedOption)=>{
      if(selectedOption===question[currentIndex].answer){
        setScore(prev=>prev+1)
      }
      if(currentIndex<question.length-1){
      setcurrentIndex(prev=>prev+1)
    }else{
      setisOver(true);
    }

  }
  

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-2xl mt-2">{question[currentIndex].question}</h2>
      {question[currentIndex].option.map((item) => {
        return (
          <button key={item} onClick={()=>{handleOptionClick(item)}} className="bg-amber-300 text-xl rounded-3xl p-3 m-2 flex flex-wrap w-full max-w-xs break-words whitespace-norma  justify-center">
            {item}
          </button>
        );
      })}
    </div>
  );
};

export default Questions;
