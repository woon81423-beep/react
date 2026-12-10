import { useState } from "react";

function Name() {
  const [wrap, setWrap] = useState("");

  return (
    <>
      <br />
      <h2>이름 입력하기</h2>
      <input
        placeholder="이름을 입력하세요" 
        value={wrap}
        onChange=
        {(e) => {
          console.log(e);
          console.log(e.target.value);
          setWrap(e.target.value);
        }}
        onFocus=
        {() => {
          setWrap("");
        }}>
      </input>
      <p>안녕하세요 {wrap}님</p>
    </>
  );
}

export default Name;
