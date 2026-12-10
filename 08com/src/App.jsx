import viteLogo from "./assets/vite.svg";
import Product from "./com/Product";
import "./App.css";

function App() {
  return (
    <div className="main">
      <h2>추천상품</h2>
      <div className="main2">
        <Product
          img="https://atimg.sonyunara.com/files/attrangs/goods/167231/list13_6b0eed4eba90c.webp?v=1"
          sub="겨울룩"
          price="19,900"
          des="따뜻한 겨울을 위한 옷"
        />
        <Product
          img="https://atimg.sonyunara.com/files/attrangs/goods/171355/list13_6b0f00f1a2e89.webp?v=1"
          sub="가을룩"
          price="29,900"
          des="멋진 가을을 위한 옷"
        />
        <Product
          img="https://atimg.sonyunara.com/files/attrangs/goods/157577/list13_6acf1a22ded97.webp?v=1"
          sub="여름룩"
          price="9,900"
          des="더운 여름을 위한 옷"
        />
        <Product
          img="https://atimg.sonyunara.com/files/attrangs/goods/140381/list13_6b02b5d6d66c3.webp?v=1"
          sub="봄룩"
          price="49,900"
          des="꽃피는 봄을 위한 옷"
        />
      </div>
    </div>
  );
}

export default App;
