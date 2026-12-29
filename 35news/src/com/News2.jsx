import { useEffect, useState } from "react";

function News() {
  const API_KEY = import.meta.env.VITE_APIKEY;
  // console.log(API_KEY)
  const [newsList, setNewsList] = useState([]);
  const news = async () => {
    const response = await fetch(
      `https://gnews.io/api/v4/top-headlines?category=business&lang=ko&apikey=${API_KEY}`,
    );

    const data = await response.json();
    console.log(data);
    // setNewsList(data.articles);
    if (response.ok) {
      setNewsList(data.articles || []);
    } else {
      console.log("API 오류:", data.errors);
    }
  };

  useEffect(() => {
    news();
  }, []);

  return (
    <>
      <h2>오늘의 뉴스</h2>
      <div>
        <button>전체</button>
        <button>경제</button>
        <button>기술</button>
        <button>연예</button>
        <button>스포츠</button>
      </div>
      <div className="news">
        {newsList.map((item, index) => (
          <div key={index}>
            <h3>{item.title}</h3>
            <img src={item.image} alt="" /> 
            <p>{item.description}</p>
            <a href={item.url} target="_blank">
              자세히보기
            </a>
            <p>{item.source.name}</p>
          </div>
        ))}
      </div>
    </>
  );
}
export default News;