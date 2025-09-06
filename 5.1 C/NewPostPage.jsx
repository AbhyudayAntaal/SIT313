import React, { useState } from "react";
import PostTypeSelector from "./components/PostTypeSelector";
import QuestionForm from "./components/QuestionForm";
import ArticleForm from "./components/ArticleForm";

export default function NewPostPage() {
  const [postType, setPostType] = useState("question");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    abstract: "",
    content: "",
    tags: ""
  });

  const handleSubmit = () => {
    console.log("Submitted:", { postType, ...formData });
    alert("Post submitted! Check console.");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>Create New Post</h2>

      <PostTypeSelector postType={postType} setPostType={setPostType} />

      {postType === "question" ? (
        <QuestionForm formData={formData} setFormData={setFormData} />
      ) : (
        <ArticleForm formData={formData} setFormData={setFormData} />
      )}

      <div style={{ marginTop: "20px", textAlign: "right" }}>
        <button onClick={handleSubmit} style={{ padding: "8px 30px" }}>
          Post
        </button>
      </div>
    </div>
  );
}
