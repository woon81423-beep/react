import "./App.css";
import Book2 from "./com/Book2";
function App() {
  const book = [
    { id: 0, name: "react", num: 200 },
    { id: 1, name: "java", num: 300 },
    { id: 2, name: "html", num: 100 },
  ];

  return (
    <>
      {book.map((book) => {
        return <Book2 book={book} />;
      })}
    </>
  );
}

export default App;
