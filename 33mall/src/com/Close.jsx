import { Link } from "react-router-dom";
import "../App.css";
/*폰트어썸*/
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartFlatbed } from "@fortawesome/free-solid-svg-icons";
//이미지
import banner from "../img/banner.png";

function Close({ dog }) {
  const items = dog.filter((item) => item.category === "옷");

  return (
    <section>
      <div className="banner_out">
        <img className="banner" src={banner}></img>
        <h2>아우터</h2>
      </div>

      <div className="dog">
        {items.map((item) => (
          <Link to={`/detail/${item.id}`} className="view">
            <div className="imgBox">
              <img src={item.img} alt={item.name} />
            </div>
            <h5 className="name">{item.name}</h5>
            <p className="price">{item.price}원</p>
            <p className="sale">할인가 : {item.sale}원</p>
            <p className="shipping">
              <FontAwesomeIcon icon={faCartFlatbed} /> {item.shipping}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Close;
