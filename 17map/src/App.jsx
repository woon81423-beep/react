import "./App.css";
import Btn from "./com/Btn"

function App() {
  const data1 = [1, 2, 3];
  return (
    <>
      {data1.map((data, i) => {
        return <p key={i}> {i} - {data}</p>;
      })}

      <Btn/>
    </>
  );
}

export default App;
