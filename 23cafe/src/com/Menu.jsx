function Menu({ item }) {
  return (
    <div className="menu">
      <img src={item.src}></img>

      <p>이름 : {item.name}</p>

      <p>가격 : {item.price}</p>
    </div>
  );
}

export default Menu;
