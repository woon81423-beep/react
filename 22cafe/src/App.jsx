import Coffee from "./com/Coffee";
import "./App.css";

function App() {
  const product = [
    { id: 1, name: "아메리카노", category: "커피" },
    { id: 2, name: "라떼", category: "커피" },
    { id: 3, name: "자몽에이드", category: "주스" },
    { id: 4, name: "초코케이크", category: "주스" },
    { id: 5, name: "바움쿠헨", category: "디저트" },
    { id: 6, name: "마카롱", category: "디저트" },
  ];
  return (
    <>
      <Coffee product={product} />
    </>
  );
}

export default App;
