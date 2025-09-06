import React from "react";

export default function ArticleForm({ formData, setFormData }) {
  return (
    <div>
      <label>Article Title</label>
      <input
        type="text"
        placeholder="Enter the headline for your article"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        style={{ width: "95%", marginBottom: "12px" }}
      />

      <label>Abstract</label>
      <textarea
        rows="3"
        placeholder="Write a short abstract..."
        value={formData.abstract}
        onChange={(e) => setFormData({ ...formData, abstract: e.target.value })}
        style={{ width: "97%", marginBottom: "12px" }}
      />

      <label>Content</label>
      <textarea
        rows="6"
        placeholder="Write your full article here..."
        value={formData.content}
        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
        style={{ width: "97%", marginBottom: "12px" }}
      />

      <label>Tags</label>
      <input
        type="text"
        placeholder="e.g., WebDev, CSS"
        value={formData.tags}
        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
        style={{ width: "95%", marginBottom: "12px" }}
      />
    </div>
  );
}
