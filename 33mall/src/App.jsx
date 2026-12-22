import { Routes, Route, Link, useNavigate } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import { Container, Nav, Navbar } from "react-bootstrap";
import ProductAll from "./com/ProductAll";
import All from "./com/All";
import Close from "./com/Close";
import Walk from "./com/Walk";
import Living from "./com/Living";
//부트스트랩
import ToggleButton from "react-bootstrap/ToggleButton";
import ToggleButtonGroup from "react-bootstrap/ToggleButtonGroup";

//폰트어썸
// import { faShieldDog } from '@fortawesome/free-solid-svg-icons'
import { useState } from "react";
import data from "./data";
import Detail from "./com/Detail";
import Footer from "./com/Footer";


function App() {
  const [search, setSearch] = useState("");
  const [list, setList] = useState("전체");

  let items = [];
  if (list == "전체") {
    items = data;
  } else {
    items = data.filter((item) => {
      return item.category == list;
    });
  }

  const dog = items.filter((item) => item.name.includes(search));

  //링크 초기화
  const navigate = useNavigate();

  const showList = (category) => {
    setList(category);
    setSearch("");
    navigate("/");
  };

  return (
    <>
      <Navbar bg="light" data-bs-theme="light">
        <Container>
          <Navbar.Brand
            as={Link}
            to="/"
            onClick={() => {
              setList("전체");
              setSearch("");
            }}
          >
            MUNGDERWEAR
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link
              as={Link}
              to="/close"
              onClick={() => {
                setList("옷");
                setSearch("");
              }}
            >
              의류
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/walk"
              onClick={() => {
                setList("산책");
                setSearch("");
              }}
            >
              산책용품
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/living"
              onClick={() => {
                setList("리빙");
                setSearch("");
              }}
            >
              리빙용품
            </Nav.Link>
          </Nav>
        </Container>

        <input
          id="usr"
          value={search}
          onChange={(e) => {
            return setSearch(e.target.value);
          }}
          placeholder="용품을 검색하세요"
        ></input>
      </Navbar>
      <ProductAll />

      <ToggleButtonGroup
        className="btn"
        type="radio"
        name="options"
        defaultValue={1}
      >
        <ToggleButton
          variant="light"
          id="tbg-radio-1"
          value={1}
          onClick={() => {
            showList("전체");
            setSearch("");
          }}
        >
          전체상품
        </ToggleButton>
        <ToggleButton
          variant="light"
          id="tbg-radio-2"
          value={2}
          onClick={() => {
            showList("옷");
            setSearch("");
          }}
        >
          아우터
        </ToggleButton>
        <ToggleButton
          variant="light"
          id="tbg-radio-3"
          value={3}
          onClick={() => {
            showList("산책");
            setSearch("");
          }}
        >
          산책용품
        </ToggleButton>
        <ToggleButton
          variant="light"
          id="tbg-radio-4"
          value={4}
          onClick={() => {
            showList("리빙");
            setSearch("");
          }}
        >
          리빙용품
        </ToggleButton>
      </ToggleButtonGroup>

      <Routes>
        <Route path="/" element={<All dog={dog} />}></Route>
        <Route path="/close" element={<Close dog={dog} />}></Route>
        <Route path="/walk" element={<Walk dog={dog} />}></Route>
        <Route path="/living" element={<Living dog={dog} />}></Route>{" "}
        <Route path="/detail/:id" element={<Detail />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
