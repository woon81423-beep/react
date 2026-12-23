import data from "../data";
import info from "../info";
import "../App.css";
import { useParams } from "react-router-dom";
/*부트스트랩*/
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";

function Detail() {
  const { id } = useParams();
  // console.log(id);
  const item = data.find((pro) => {
    // console.log(pro)
    return pro.id == id;
  });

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
                  style={{ width: "200px" }}
                >
                  <Dropdown.Item href="#/action-1">Yellow</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Green</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Black</Dropdown.Item>
                </DropdownButton>
              </div>
            ) : item.category == "산책" ? (
              <div className="choice">
                <DropdownButton id="dropdown-basic-button" title="길이선택">
                  <Dropdown.Item href="#/action-1">10cm</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">20cm</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">30cm</Dropdown.Item>
                </DropdownButton>
              </div>
            ) : item.category == "리빙" ? (
              <div className="choice">
                <DropdownButton id="dropdown-basic-button" title="사이즈 선택">
                  <Dropdown.Item href="#/action-1">S</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">M</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">L</Dropdown.Item>
                </DropdownButton>
              </div>
            ) : (
              <div className="choice">
                <DropdownButton id="dropdown-basic-button" title="아무거나선택">
                  <Dropdown.Item href="#/action-1">히히</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">헤헤</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">힝</Dropdown.Item>
                </DropdownButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Detail;
