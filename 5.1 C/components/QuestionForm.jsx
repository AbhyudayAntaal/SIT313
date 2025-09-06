import React from "react";

export default function QuestionForm({ formData, setFormData }) {
  return (
    <div>
      <label>Question Title</label>
      <input
        type="text"
        placeholder="e.g., Why is my code not compiling?"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        style={{ width: "95%", marginBottom: "12px" }}
      />

      <label>Details</label>
      <textarea
        rows="5"
        placeholder="Describe your issue in detail..."
        value={formData.description}
        onChange={(e) =>
          setFormData({ ...formData, description: e.target.value })
        }
        style={{ width: "97%", marginBottom: "12px" }}
      />

      <label>Tags</label>
      <input
        type="text"
        placeholder="e.g., React, JavaScript"
        value={formData.tags}
        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
        style={{ width: "95%", marginBottom: "12px" }}
      />
    </div>
  );
}
