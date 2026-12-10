import { useState } from "react";

function Plus2() {
  const [num, setNum] = useState(0);
  const add = () => {
    setNum(num + 1);
  };
  return (
    <>
      <p>숫자올라가 : {num}</p>
      <button onClick={add}>click</button>
    </>
  );
}
export default Plus2;
