import { Link } from "react-router-dom";
/*폰트어썸*/
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartFlatbed } from "@fortawesome/free-solid-svg-icons";

function Menu({ item }) {
  return (
    <ul className="menu">
      <li>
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
      </li>
    </ul>
  );
}

export default Menu;
