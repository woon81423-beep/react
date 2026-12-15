import "./App.css";
import Hello from "./com/Hello"

function App() {
  const subject = ["react", "java", "html"];

  return (
    <>
      <Hello subject={subject} />
    </>
  );
}

export default App;
