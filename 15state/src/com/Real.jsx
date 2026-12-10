import { useState } from "react";

function Real() {
  const [login, setLogin] = useState(false);
  const [id, setId] = useState("");
  const loginBtn = () => {
    if (id == "") {
      alert("이름을 쓰세요");
    } else {
      setLogin(true);
    }
  };
  const logoutBtn = () => {
    setLogin(false);
    setId("");
  };
  return (
    <>
      {login ? (
        <div>
          <span>안녕하세요 {id}님 환영합니다잉</span>
          <button onClick={logoutBtn}>로그아웃</button>
        </div>
      ) : (
        <div>
          <input
            placeholder="아이디를 입력하세요"
            value={id}
            onChange={(e) => {
              setId(e.target.value);
            }}
          ></input>
          <button onClick={loginBtn}>로그인</button>
        </div>
      )}
    </>
  );
}

export default Real;
