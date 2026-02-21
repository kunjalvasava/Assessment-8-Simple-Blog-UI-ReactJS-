import React from 'react';

const BlogCard = ({ blog, onClick }) => {
  const cardStyle = {
    border: '1px solid #ddd',
    padding: '15px',
    borderRadius: '8px',
    width: '250px',
    cursor: 'pointer',
    backgroundColor: '#f9f9f9'
  };

  return (
    <div style={cardStyle} onClick={onClick}>
      <h3>{blog.title}</h3>
      <p>{blog.excerpt}</p>
      <button>Read More</button>
    </div>
  );
};

export default BlogCard;