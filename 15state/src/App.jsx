import { useState } from "react";
import Real from "./com/Real.jsx";
import "./App.css";

function App() {
  const [login, setLogin] = useState(false);
  const [id, setId] = useState("");
  const logoutBtn = () => {
    setLogin(false);
    setId("");
  };
  const loginBtn = () => {
    if (id == "") {
      alert("아이디를 입력해주세요");
    } else {
      setLogin(true);
    }
  };

  return (
    <>
      <h2>로그인 실습</h2>
      {login ? (
        <div>
          <span>안녕하세요 {id}님 환영합니다.</span>
          <button onClick={logoutBtn}>로그아웃</button>
        </div>
      ) : (
        <div>
          <input
            placeholder="아이디를 입력하세요"
            value={id}
            onChange={(e) => {
              setId(e.target.value);
            }}
          ></input>
          <button onClick={loginBtn}>로그인</button>
        </div>
      )}

      <br/>

      <h2>혼자실습</h2>
      <Real/>
    </>
  );
}

export default App;
