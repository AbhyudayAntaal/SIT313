import React from 'react';

function TutorialCard({ title, img }) {
  return (
    <div style={{
      flex: "1",
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "1rem",
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      maxWidth: "250px"
    }}>
      <img 
        src={img} 
        alt={title} 
        style={{ 
          width: "100%", 
          height: "150px", 
          objectFit: "cover", 
          borderRadius: "4px",
          marginBottom: "10px"
        }} 
      />
      <h3 style={{ fontWeight: "600" }}>{title}</h3>
    </div>
  );
}

export default TutorialCard;
