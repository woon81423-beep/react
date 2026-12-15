function Book2(book) {
  console.log(book);
  return (
    <>
      <h2>이 책의 이름은 처음만난 {book.name}입니다. </h2>
      <p>이 책은 총 {book.num}페이지입니다.</p>
    </>
  );
}
export default Book2;
