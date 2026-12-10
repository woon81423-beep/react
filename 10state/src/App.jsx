import "./App.css";
import Plus from "./com/Plus.jsx";
import Plus2 from "./com/Plus2.jsx";

function App() {

  let num = 0;
  const add = () => {
    num++;
    console.log(num);
  };

  return (
    <>
      <p>숫자 : {num}</p>
      <button onClick={add}>클릭</button>
      <Plus />
      <Plus2 />
    </>
  );
}

export default App;
