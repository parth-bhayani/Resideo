import React, { useState } from "react";
import "./BlogPage.css";
import { useData } from "../../context/DataContext";

const tags = ["Architecture", "Design", "Interior"];

const BlogPage = () => {
  const { blogPosts: articles } = useData();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  // Build dynamic categories from posts
  const categoryMap = {};
  articles.forEach((a) => {
    if (a.status === "published") {
      categoryMap[a.category] = (categoryMap[a.category] || 0) + 1;
    }
  });
  const categories = Object.entries(categoryMap).map(([name, count]) => ({ name, count }));

  const publishedArticles = articles.filter((a) => a.status === "published");

  const featuredArticles = publishedArticles.filter((a) => a.featured);
  const gridArticles = publishedArticles.filter((a) => !a.featured);

  const handlePrev = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? featuredArticles.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentSlide((prev) =>
      prev === featuredArticles.length - 1 ? 0 : prev + 1
    );
  };

  const featured = featuredArticles[currentSlide] || publishedArticles[0];

  if (!featured) {
    return (
      <div className="blog-page">
        <div className="blog-header">
          <h1>Latest Articles</h1>
          <p>No published articles yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-page">
      {/* Header */}
      <div className="blog-header">
        <h1>Latest Articles</h1>
        <p>
          Read our latest articles on real estate, architecture, interior design,
          and more
        </p>
      </div>

      {/* Main Content */}
      <div className="blog-main-content">
        {/* Articles Grid */}
        <div className="blog-articles-grid">
          {gridArticles.map((article) => (
            <div className="blog-article-card" key={article._id || article.id}>
              <div className="article-image-wrapper">
                <img src={article.image} alt={article.title} />
              </div>
              <div className="article-card-body">
                <span className="article-category">{article.category}</span>
                <h3>{article.title}</h3>
                <span className="article-date">{article.date || new Date(article.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <aside className="blog-sidebar">
          {/* Search */}
          <div className="sidebar-search">
            <h4>Search Articles</h4>
            <div className="search-input-wrapper">
              <input
                type="text"
                placeholder=""
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="search-submit-btn" aria-label="Search">
                🔍
              </button>
            </div>
          </div>

          {/* Recent Articles */}
          <div className="sidebar-recent">
            <h4>Recent Articles</h4>
            {publishedArticles.slice(1, 6).map((article) => (
              <div className="recent-article-item" key={article._id || article.id}>
                <div className="recent-article-thumb">
                  <img src={article.image} alt={article.title} />
                </div>
                <div className="recent-article-info">
                  <p>{article.title}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Categories */}
          <div className="sidebar-categories">
            <h4>Categories</h4>
            <ul className="category-list">
              {categories.map((cat) => (
                <li key={cat.name}>
                  <a href="#">
                    {cat.name}{" "}
                    <span className="category-count">({cat.count})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="sidebar-tags">
            <h4>Tags</h4>
            <div className="tags-list">
              {tags.map((tag) => (
                <span className="tag-item" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BlogPage;
