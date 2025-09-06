import React from "react";

export default function PostTypeSelector({ postType, setPostType }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <span style={{ marginRight: "10px" }}>Choose Post Type:</span>
      <label style={{ marginRight: "15px" }}>
        <input
          type="radio"
          value="question"
          checked={postType === "question"}
          onChange={(e) => setPostType(e.target.value)}
        />
        Question
      </label>
      <label>
        <input
          type="radio"
          value="article"
          checked={postType === "article"}
          onChange={(e) => setPostType(e.target.value)}
        />
        Article
      </label>
    </div>
  );
}
