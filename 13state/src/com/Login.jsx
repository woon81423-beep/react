import { useState } from "react";

function Login() {
  const [inner, setInner] = useState(true);
  return (
    <>
      <h2>{inner ? "로그인이 필요합니다." : "환영합니다"}.</h2>
      <button
        className={inner ? "on" : "no"}
        onClick={() => {
          setInner(!inner);
        }}
      >
        {inner ? "로그인" : "로그아웃"}
      </button>
    </>
  );
}
export default Login;
