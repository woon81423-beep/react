import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function News() {
  const API_KEY = import.meta.env.VITE_APIKEY;
  const [newsList, setNewsList] = useState([]);

  const fetchNews = async (url) => {
    const response = await fetch(url);
    const data = await response.json();

    if (response.ok) {
      setNewsList(data.articles || []);
    } else {
      console.log("API 오류:", response.status, data.errors);
    }
  };

  const getNews = (category) => {
    // 내 컴퓨터에서는 직접 요청, 배포한 곳에서는 api/news.js 경유
    const url = import.meta.env.DEV
      ? `https://gnews.io/api/v4/top-headlines?category=${category}&lang=ko&apikey=${API_KEY}`
      : `/api/news?category=${category}`;

    fetchNews(url);
  };

  useEffect(() => {
    const timer = setTimeout(() => getNews("general"), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <h2>TODAY NEWS</h2>

      <div>
        <button onClick={() => getNews("general")}>전체</button>
        <button onClick={() => getNews("business")}>경제</button>
        <button onClick={() => getNews("technology")}>기술</button>
        <button onClick={() => getNews("entertainment")}>연예</button>
        <button onClick={() => getNews("sports")}>스포츠</button>
      </div>
      <Link to="/board">
        <button className="free">자유게시판</button>
      </Link>

      <div className="news">
        {newsList.map((item, index) => (
          <div key={index} className="new">
            <h3>{item.title}</h3>
            <img src={item.image} alt={item.title} />
            <p className="text">{item.description}</p>
            <p className="down">{item.source.name}</p>
            <div className="link_a">
              <a href={item.url} target="_blank">
                자세히보기
              </a>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
export default News;