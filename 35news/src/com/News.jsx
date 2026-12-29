import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function News() {
  const API_KEY = import.meta.env.VITE_APIKEY;
  const [newsList, setNewsList] = useState([]);
  const [search, setSearch] = useState("");

  // 카테고리와 검색이 같이 쓰는 요청 함수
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
    fetchNews(
      `https://gnews.io/api/v4/top-headlines?category=${category}&lang=ko&apikey=${API_KEY}`,
    );
  };

  const searchNews = () => {
    if (!search.trim()) return; // 빈칸이면 요청 안 함

    fetchNews(
      `https://gnews.io/api/v4/search?q=${encodeURIComponent(search)}&lang=ko&apikey=${API_KEY}`,
    );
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
