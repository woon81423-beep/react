import { useState } from "react";
import "./App.css";

function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "dark" : "light"}>
      <h2>WEBSITE</h2>
       <button onClick={() => { setDark(!dark) }}>{dark ? "라이트모드" : "다크모드"}</button>
    </div>
  );
}

export default App;
