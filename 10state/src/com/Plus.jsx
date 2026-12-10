import { useState } from "react";

function Plus() {
  const [num, setNum] = useState(0);

  const add = () => {
    setNum(num + 1);
    console.log(num);
  };

  return (
    <>
      <p>숫자 : {num}</p>
      <button onClick={add}>클릭</button>
    </>
  );
}

export default Plus;
