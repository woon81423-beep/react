function Card() {
  const cards = [1, 2, 3];
  return (
    <>
      {cards.map((item) => (
        <div key={item}>
          <h2>card{item}</h2>
          <p>카드{item}입니다</p>
        </div>
      ))}
    </>
  );
}
export default Card;
