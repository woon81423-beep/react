function Btn() {
  const names = ["html", "css", "js"];

  return (
    <>
      {names.map((name) => (
        <button>{name}</button>
      ))}
    </>
  );
}
export default Btn;
