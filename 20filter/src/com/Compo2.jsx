function Compo2() {
  const students = [
    { name: "html", num: 25 },
    { name: "java", num: 30 },
    { name: "jQuery", num: 20 },
    { name: "react", num: 35 },
  ];
  //   console.log(students)
  return (
    <>
      {students
        .filter((item) => item.num >= 30)
        .map((item) => (
          <div key={item.name}>
            표시되는 학생은 점수가 30점 이상입니다.
            <p>
              이름 : {item.name} / 점수 : {item.num}
            </p>
          </div>
        ))
        }
    </>
    
  );
  
}
export default Compo2;

//조건1. num이 >= 30 인것만 출력
