import "../App.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="inner">
        <div>
          <h2>
            <a href="/">멍더웨어 (MUNGDEOWEAR)</a>
          </h2>
          <p>
            반려견의 산책과 일상을 더 따뜻하고 편안하게 만드는 의류·산책·리빙
            스토어
          </p>
          <p>
            전 상품 기본 배송비 3,000원 · 상품별 할인가(sale)는 프로모션에 따라
            변동될 수 있습니다.
          </p>
        </div>

        <nav className="footer_mid">
          <div>
            <h3>카테고리</h3>
            <ul>
              <li>
                <a href="#category-clothes">옷</a>
              </li>
              <li>
                <a href="#category-walk">산책</a>
              </li>
              <li>
                <a href="#category-living">리빙</a>
              </li>
            </ul>
          </div>

          <div>
            <h3>고객지원</h3>
            <ul>
              <li>
                <a href="/">자주 묻는 질문</a>
              </li>
              <li>
                <a href="/">배송 및 교환·반품</a>
              </li>
              <li>
                <a href="/">이용약관</a>
              </li>
              <li>
                <a href="/">개인정보처리방침</a>
              </li>
            </ul>
          </div>

          <div>
            <h3>CS CENTER</h3>
            <ul>
              <li>1588-0000</li>
              <li>평일 10:00 - 17:00 (점심 12:00 - 13:00)</li>
              <li>주말·공휴일 휴무</li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="footer-bottom">
        <p>
          상호: 주식회사 멍더웨어 | 대표: 홍길동 | 사업자등록번호: 000-00-00000
          | 주소: 서울특별시 강서구 화곡로 000 | 이메일:
          help@mungdeowear.example
        </p>
        <p>© 2026 MUNGDEOWEAR. All rights reserved.</p>
      </div>
    </footer>
  );
}
