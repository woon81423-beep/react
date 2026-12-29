import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  doc,
  deleteDoc,
} from "firebase/firestore";

export default function List() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPosts(data);
    });
  }, []);

  //삭제키
  const del = async (id) => {
    // console.log(id);
    await deleteDoc(doc(db, "posts", id));
  };
  //내용보기
  const [openId, setOpenId] = useState(null);
  //
  return (
    <>
      <h2>게시판</h2>
      {posts.map((post) => (
        <div className="list" key={post.id}>
          <h3
            onClick={() => setOpenId(openId === post.id ? null : post.id)}
            style={{ cursor: "pointer" }}
          >
            {post.title}
          </h3>
          <p>{post.createdAt?.toDate().toLocaleString("ko-KR")}</p>
          <button onClick={() => del(post.id)}>삭제</button>

          {openId === post.id && <p className="content">{post.content}</p>}
        </div>
      ))}
    </>
  );
}
