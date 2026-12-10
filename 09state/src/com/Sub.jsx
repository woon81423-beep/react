import { useState } from "react";
function Sub() {
  const [num, setNum] = useState("리액트");

  const luck = () => {
    setNum(!num);
  };
  return (
    <>
      <p>여기는 {num == true ? "mbc" : "리액트2"} 입니다.</p>
      <button onClick={luck}>click</button>
    </>
  );
}
export default Sub;
