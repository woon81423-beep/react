import data from "../data";
import Menu from "./Menu";
import { useState } from "react";
//버튼
import ToggleButton from "react-bootstrap/ToggleButton";
import ToggleButtonGroup from "react-bootstrap/ToggleButtonGroup";

export default function Best() {
  const [menu, setMenu] = useState("실시간");

  const menuList = ["실시간", "일간", "주간", "월간"];
  const bestList = {
    실시간: [11, 22, 13, 24, 2],
    일간: [21, 22, 23, 14, 2],
    주간: [11, 5, 15, 25, 3],
    월간: [9, 21, 13, 7, 4],
  };
  //   console.log(bestList[menu])

  const bestItem = data.filter((item) => {
    return bestList[menu].includes(item.id);
  });
  //   console.log(bestItem);
  return (
    <>
      <h3>베스트</h3>
      <div className="best">
        <ToggleButtonGroup
          className="btn"
          type="radio"
          name="options"
          //   defaultValue={1}
        >
          {menuList.map((item) => {
            return (
              <ToggleButton
                className={menu == item ? "active" : ""}
                variant="light"
                // id="tbg-radio-1"
                // value={1}
                onClick={() => {
                  setMenu(item);
                }}
              >
                {item}
              </ToggleButton>
            );
          })}
        </ToggleButtonGroup>
      </div>

      <ul className="dog">
        {bestItem.map((item) => {
          return <Menu item={item}></Menu>;
        })}
      </ul>
    </>
  );
}
