import data from "../data";
import info from "../info";
import "../App.css";
import { useParams } from "react-router-dom";
import { useState } from "react";
/*부트스트랩*/
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import Button from "react-bootstrap/Button";
import CloseButton from "react-bootstrap/CloseButton";

function Detail() {
  const { id } = useParams();
  // console.log(id);
  const item = data.find((pro) => {
    // console.log(pro)
    return pro.id == id;
  });

  const [dis, setDis] = useState(false);
  const [color, setColor] = useState("색선택");
  const [size, setSize] = useState("사이즈선택");
  const [cm, setCm] = useState("길이선택");
  const [qty, setQty] = useState(1); //선택한 수량
  const sale = item.sale; //아이템 가격
  const total = sale * qty; //총 가격 = 가격 * 수량

  return (
    <div>
      <div className="detail">
        <div className="left detail_img">
          <img src={item.img} alt={item.name} />
        </div>
        <div className="right">
          <div>
            <h3>{item.name}</h3> <p className="desc">{item.desc}</p>
            <p className="price">판매가 : {item.price}원</p>
            <p className="sale">할인가 : {item.sale}원</p>
          </div>

          <ul className="right_info">
            <li>
              <p>적립</p>
              <p className="bold">
                <spna className="green">{info.point}</spna>
                <br />
                {info.membership}
              </p>
            </li>
            <li>
              <p>혜택</p>
              <p>{info.benefit}</p>
            </li>
            <li>
              <p>배송</p>
              <p>
                {info.ship}
                <br />
                {info.ship2}
                <br />
                {info.ship3}
                <br />
                배송비 : {info.ship4}원
              </p>
            </li>
          </ul>
          <div className="option">
            <h5>*옵션 필수</h5>
            {item.category == "옷" ? (
              <div className="choice">
                <DropdownButton
                  id="dropdown-basic-button"
                  title="색상선택"
                  onSelect={(value) => {
                    setColor(value);
                    setDis(true);
                    setQty(1);
                  }}
                >
                  <Dropdown.Item eventKey="Yellow">Yellow</Dropdown.Item>
                  <Dropdown.Item eventKey="Green">Green</Dropdown.Item>
                  <Dropdown.Item eventKey="Black">Black</Dropdown.Item>
                </DropdownButton>

                <DropdownButton
                  id="dropdown-basic-button"
                  title="사이즈 선택"
                  onSelect={(value) => {
                    setSize(value);
                    setDis(true);
                    setQty(1);
                  }}
                >
                  <Dropdown.Item eventKey="S">S</Dropdown.Item>
                  <Dropdown.Item eventKey="M">M</Dropdown.Item>
                  <Dropdown.Item eventKey="L">L</Dropdown.Item>
                </DropdownButton>
              </div>
            ) : item.category == "산책" ? (
              <div className="choice">
                <DropdownButton
                  id="dropdown-basic-button"
                  title="색상선택"
                  onSelect={(value) => {
                    setColor(value);
                    setDis(true);
                    setQty(1);
                  }}
                >
                  <Dropdown.Item eventKey="Yellow1">Yellow</Dropdown.Item>
                  <Dropdown.Item eventKey="Green">Green</Dropdown.Item>
                  <Dropdown.Item eventKey="Black">Black</Dropdown.Item>
                </DropdownButton>

                <DropdownButton
                  id="dropdown-basic-button"
                  title="길이선택"
                  onSelect={(value) => {
                    setCm(value);
                    setDis(true);
                    setQty(1);
                  }}
                >
                  <Dropdown.Item eventKey="10cm">10cm</Dropdown.Item>
                  <Dropdown.Item eventKey="20cm">20cm</Dropdown.Item>
                  <Dropdown.Item eventKey="30cm">30cm</Dropdown.Item>
                </DropdownButton>
              </div>
            ) : (
              <div className="choice">
                <DropdownButton
                  id="dropdown-basic-button"
                  title="색상선택"
                  onSelect={(value) => {
                    setColor(value);
                    setDis(true);
                    setQty(1);
                  }}
                >
                  <Dropdown.Item eventKey="레드">레드</Dropdown.Item>
                  <Dropdown.Item eventKey="블루">블루</Dropdown.Item>
                  <Dropdown.Item eventKey="화이트">화이트</Dropdown.Item>
                </DropdownButton>

                <DropdownButton
                  id="dropdown-basic-button"
                  title="사이즈 선택"
                  onSelect={(value) => {
                    setSize(value);
                    setDis(true);
                    setQty(1);
                  }}
                >
                  <Dropdown.Item eventKey="S">S</Dropdown.Item>
                  <Dropdown.Item eventKey="M">M</Dropdown.Item>
                  <Dropdown.Item eventKey="L">L</Dropdown.Item>
                </DropdownButton>
              </div>
            )}
            <div className={dis ? "total on" : "total"}>
              <div className="total_top">
                <div className="select">
                  {item.category == "옷" ? (
                    <p>
                      {color} / {size}
                    </p>
                  ) : item.category == "산책" ? (
                    <p>
                      {color} / {cm}
                    </p>
                  ) : (
                    <p>
                      {color} / {size}
                    </p>
                  )}
                  <button
                    className="close"
                    onClick={() => {
                      setColor("색상선택");
                      setCm("길이선택");
                      setSize("사이즈 선택");
                      setQty(1);
                      setDis(false);
                    }}
                  >
                    X
                  </button>
                </div>
                <div className="qty">
                  <div>
                    <button
                      variant="dark"
                      onClick={() => {
                        // setQty(qty - 1);
                        setQty(Math.max(1, qty - 1));
                      }}
                    >
                      -
                    </button>
                    <span>{qty}</span>
                    <button onClick={() => setQty(qty + 1)}>+</button>
                  </div>
                  <strong>{total.toLocaleString()}</strong>
                </div>
              </div>

              <div className="total_bottom">
                <span>총 {qty}개</span>

                <strong className="red">
                  총 금액 {total.toLocaleString()}원
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Detail;
