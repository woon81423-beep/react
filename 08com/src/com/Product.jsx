function Product({ img, sub, price, des }) {
  return (
    <div className="wrap">
      <div className="grim"><img src={img} /></div>
      <h3>상품명 : {sub}</h3>
      <p>가격 : {price}</p>
      <p>상품설명 : {des}</p>
    </div>
  );
}
export default Product;
