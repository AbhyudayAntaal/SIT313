import React from "react";
import ArticleCard from "./ArticleCard";

const FeaturedArticles = () => {
  const articles = [
    {
      title: "Exploring Modern C++",
      summary:
        "Learn how C++17 and C++20 features are shaping efficient and expressive programming for high-performance systems.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQD5xXTlqXkOIoV5A-C4TRN_w0GGTa8ThzuSw&s",
    },
    {
      title: "Building Scalable Apps with C#",
      summary:
        "Discover how C# and .NET empower developers to create robust, cross-platform, and enterprise-grade applications.",
      image:
        "https://miro.medium.com/v2/resize:fit:1400/1*9lIyJ63sk3C-oJixpNh_gg.jpeg",
    },
    {
      title: "Artificial Intelligence in 2025",
      summary:
        "An in-depth look at how AI is revolutionizing automation, data science, and human decision-making in the modern world.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFSb1ygTev_0qA-Gim8QzWID8w_F_y0tkO5w&s",
    },
  ];

  return (
    <section style={{ padding: "50px 60px", textAlign: "center" }}>
      <section id="articles" style={{ padding: "50px 60px", textAlign: "center" }}></section>
      <h2
        style={{
          fontSize: "2rem",
          marginBottom: "40px",
          color: "#008080",
          fontWeight: "bold",
        }}
      >
        Trending Articles
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
          gap: "40px",
          justifyItems: "center",
        }}
      >
        {articles.map((article, index) => (
          <ArticleCard
            key={index}
            title={article.title}
            summary={article.summary}
            image={article.image}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedArticles;
