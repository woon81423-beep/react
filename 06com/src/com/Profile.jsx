function Profile(pro) {
    console.log(pro)
  return <div>
    <p>이름 : {pro.name}</p>
    <p>위치 : {pro.map}</p>
    <p>전화번호 : {pro.num}</p>
  </div>;
}
export default Profile;
