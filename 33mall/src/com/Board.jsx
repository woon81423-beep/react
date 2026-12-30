import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import List from "./List";

export default function Board() {
  const [title, setTitel] = useState("제목");
  const [content, setContent] = useState("내용");
  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "posts"), {
      title,
      content,
      createdAt: serverTimestamp(),
    });
    setTitel("");
    setContent("");
  };

  return (
    <>
      <h2>글쓰기</h2>
      <Form onSubmit={handleSubmit} className="board">
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label>제목</Form.Label>
          <Form.Control
            type="text"
            placeholder="제목을 입력해주세요"
            value={title}
            onChange={(e) => {
              //   console.log(e);
              return setTitel(e.target.value);
            }}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
          <Form.Label>내용</Form.Label>
          <Form.Control
            as="textarea"
            placeholder="내용을 입력해주세요"
            rows={3}
            value={content}
            onChange={(e) => {
              return setContent(e.target.value);
            }}
          />
        </Form.Group>
        <Button variant="primary" type="submit">
          글쓰기
        </Button>
      </Form>
      <List />
    </>
  );
}
