import { Link } from "react-router-dom";
import "../App.css";
/*폰트어썸*/
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
 faCartFlatbed
} from "@fortawesome/free-solid-svg-icons";
//이미지
import banner01 from "../img/banner01.png";

function Walk({ dog }) {
  const items = dog.filter((item) => item.category === "산책");

  return (
    <section>
       <div className="banner_out">
              <img className="banner" src={banner01}></img>
              <h2>산책용품</h2>
            </div>

      <div className="dog">
        {items.map((item) => (
         <Link to={`/detail/${item.id}`} className="view">
        <div className="imgBox"><img src={item.img} alt={item.name}/></div>
       <h5 className="name">{item.name}</h5>
            <p className="price">{item.price}원</p>
            <p className="sale">할인가 : {item.sale}원</p>
            <p className="shipping"><FontAwesomeIcon icon={faCartFlatbed} /> {item.shipping}</p>
      </Link>
        ))}
      </div>
    </section>
  );
}

export default Walk;
