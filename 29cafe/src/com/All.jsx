import Menu from "./Menu";

function All({ stu }) {
  return (
    <div className="coffee">
      {stu.map((item) => {
        return <Menu item={item} key={item.id} />;
      })}
    </div>
  );
}

export default All;