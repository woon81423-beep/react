import data from "../data";
import "../App.css";
import { useParams } from "react-router-dom";
/*폰트어썸*/
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
 faCartFlatbed
} from "@fortawesome/free-solid-svg-icons";

function Detail() {
  const { id } = useParams();
  const item = data.find((pro) => {
    // console.log(pro)
    return pro.id == id;
  });
  return (
    <ul className="detail">
      <li className="detail_img">
        <img src={item.img} alt={item.name} />
      </li>
      <li>
        <h3>
          {item.name}
          <span>({item.category})</span>
        </h3> <p className="desc">{item.desc}</p>
        <p className="price">{item.price}원</p>
        <p>할인가 : {item.sale}원</p>
        <p className="shipping"><FontAwesomeIcon icon={faCartFlatbed} /> {item.shipping}</p>
       
      </li>
    </ul>
  );
}
export default Detail;
