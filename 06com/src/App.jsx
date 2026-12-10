import "./App.css";
import Main from "./com/Main";
import Profile from "./com/Profile"

function App() {
  return (
    <>
      <Main title="리액트" page={300} />
      <h2>자기소개</h2>
      <Profile name="김가원" map="서울" num="010-1234-1234"></Profile>
    </>
  );
}

export default App;
