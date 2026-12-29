async function handler(req, res) {
  // API KEY 가져오기
  const API_KEY = process.env.VITE_APIKEY;

  // 검색어와 카테고리 가져오기
  const { category } = req.query;

  let url;

  url = `https://gnews.io/api/v4/top-headlines?category=${category || "general"}&lang=ko&apikey=${API_KEY}`;

  // GNews에 뉴스 요청
  const response = await fetch(url);

  // 뉴스 데이터 가져오기
  const data = await response.json();

  // React로 뉴스 데이터 전달
  res.status(200).json(data);
}
export default handler;
