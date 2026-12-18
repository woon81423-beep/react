import { Link } from "react-router-dom";

function Menu({ item }) {
  return (
    <ul className="coffee">
    <li>
      <Link to={`/detail/${item.id}`} className="view">
        <img src={item.src} />
        <p>{item.name}</p>
        <p>{item.price}원</p>
      </Link>
    </li></ul>
  );
}

export default Menu;