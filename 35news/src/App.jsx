import "./App.css";
import News from "./com/News";
import Board from "./com/Board";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<News />} />
      <Route path="/board" element={<Board />} />
    </Routes>
  );
}

export default App;