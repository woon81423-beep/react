function Hello({subject}) {
  console.log(subject);
  return (
    <>
      {subject.map((sub) => {
        return <h2>안녕 {sub}</h2>;
      })}
    </>
  );
}
export default Hello;
