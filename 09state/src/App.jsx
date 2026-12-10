import "./App.css";
import { useState } from "react";
import Sub from "./com/Sub.jsx";
import Sub2 from "./com/Sub2.jsx";

function App() {
  const [name, setName] = useState("리액트");
  console.log(name);

  return (
    <>
      <p>안녕하세요. {name}입니다</p>
      <button
        onClick={() => {
          setName("mbc");
        }}
      >
        클릭
      </button>
   
    <Sub/>
    <Sub2/>
    </>
  );
}

export default App;
