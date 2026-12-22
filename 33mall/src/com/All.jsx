import Menu from "./Menu";
import "../App.css";

function All({ dog }) {
  return (
    <ul className="dog">
      {dog.map((item) => (
        <Menu item={item} key={item.id} />
      ))}
    </ul>
  );
}
export default All;
