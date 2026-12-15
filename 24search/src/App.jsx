import { useState } from "react";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const fruits = ["귤", "사과", "딸기", "바나나"];
  const result = fruits.filter((item)=>
  item.includes(search))
  // console.log(result)

  return (
    <>
      <h2>과일</h2>
      <input 
      value={search} placeholder="과일이름입력" 
      onChange = {(e)=>{
        return setSearch(e.target.value)
      }}></input>
      
      {result.map((item,i)=>{
        return <p key={i}>{item}</p>
      })}
    </>
  );
}

export default App;
