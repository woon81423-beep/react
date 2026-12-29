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
  return (
    <>
      <h2>게시판 글 읽기</h2>
      {posts.map((post) => {
        // console.log(post);
        return (
          <div className="list">
            <h3>{post.title}</h3>
            <h3>{post.content}</h3>
            <p>{post.createdAt?.toDate().toLocaleString("ko-KR")}</p>
            <button onClick={() => del(post.id)}>삭제</button>
          </div>
        );
      })}
    </>
  );
}
