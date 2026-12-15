function Book({ book }) {
  console.log(book);
  return (
    <>
      {book
        .filter((item) => item.id == 2)
        .map((item) => (
          <div key={item.id}>
            <h2>이 책의 이름은 처음만난 {item.name}입니다</h2>
            <p>이 책은 총 {item.num}페이지로 이루어져 있습니다</p>
          </div>
        ))}
    </>
  );
}
export default Book;
