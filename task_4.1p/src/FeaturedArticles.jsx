import React from 'react';
import ArticleCard from './ArticleCard';

const articles = [
  { id: 1, title: "React Basics", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeoqmEC3hmAuYOLEFCitbByZz66sQxr4Gaiw&s" },
  { id: 2, title: "JSX Explained", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6ZPlcqpMfS6sNu_BVmlxwPCaktT7Ydb28ew&s" },
  { id: 3, title: "Components Guide", img: "https://www.patterns.dev/img/reactjs/react-components@1.5x.svg" },
];

function FeaturedArticles() {
  return (
    <section style={{ padding: '2rem', textAlign: "center" }}>   
      <h2 style={{ marginBottom: "1rem" }}>Featured Articles</h2>
      <div style={{
        display: "flex",
        gap: "1.5rem",
        justifyContent: "center",
        alignItems: "stretch",
        flexWrap: "wrap"
      }}>
        {articles.map(article => (
          <ArticleCard key={article.id} title={article.title} img={article.img} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedArticles;
