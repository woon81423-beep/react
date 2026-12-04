import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  let name = "리액트";
  let num1 = 10;
  let num2 = 20;
  let login = "x";
  let score = 60;
  let st = {color:"red", 
    "font-size":"20px"}
  
  return (
    <>
      <h3>{name}를 공부합시다</h3>
      <p>오늘부터 시작</p>
      <p>더하기 : {num1 + num2}</p>
      <p>곱하기 : {num1 * num2}</p>
      <p>나누기 : {num1 / num2}</p>
      <p>빼기 : {num1 - num2}</p>
      {login == "y" ? <div>회원</div> : <div style={st}>비회원</div>}
      {score >= 60 ? "합격" : "불합격" }
      

    </>
  );
}

export default App;
//점수가 60점 이상이면 합격 아니면 불합격
//