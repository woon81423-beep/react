import { useState } from "react";
import "./App.css";
import Name from "./com/Name.jsx";
 
function App() {
  const [login, setLogin] = useState(false);

  return (
    <>
      <h2>{login ? "환영합니다" : "로그인이 필요합니다"}</h2>
      <button
        onClick={() => {
          setLogin(!login);
        }}
      >
        {login ? "로그아웃" : "로그인"}
      </button>
      <Name/>
    </>
  );
}

export default App;
