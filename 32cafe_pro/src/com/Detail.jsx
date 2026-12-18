import data from "../data";
import "../App.css";
import { useParams } from "react-router-dom";

function Detail() {
  const { id } = useParams();
  const item = data.find((pro) => {
    // console.log(pro);
    return pro.id == id;
  });
  console.log("디테일", item);
  return (
    <ul className="detail">
      <li>
        <img src={item.src} />
      </li>
      <li>
        <h2>{item.name}<span>({item.category})</span></h2>
        <p>가격 :{item.price}원</p>
        <p>{item.desc}</p>
        <p>어울리는 푸드 : {item.food}</p>
      </li>
    </ul>
  );
}
export default Detail;
