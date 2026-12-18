import Menu from "./Menu";

function All({ stu }) {
  return (
    <ul className="coffee">
      {stu.map((item) => (
        <Menu item={item} key={item.id} />
      ))}
    </ul>
  );
}

export default All;