function Compo1() {
  const names = ["react", "java", "html"];
  const list = names.filter((name) => {
    return name == "react";
  });
  return (
    <>
      {/* <p>{list}</p> */}
        {list.map((item)=>{
            return <p>{item}</p>
        })}

    </>
  );
}
export default Compo1;
