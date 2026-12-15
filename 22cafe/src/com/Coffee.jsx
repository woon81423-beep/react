function Coffee({ product }) {
  console.log(product);
  return (
    <>
      <h2>커피</h2>
      {product
        .filter((item) => item.category == "커피")
        .map((item) => (
          <h3>이름 : {item.name}</h3>
        ))}
    </>
  );
}
export default Coffee;
