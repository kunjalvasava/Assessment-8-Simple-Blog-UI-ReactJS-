import React from 'react';

const BlogDetail = ({ blog, onBack }) => {
  return (
    <div>
      <button onClick={onBack} style={{ marginBottom: '15px' }}>← Back to List</button>
      <h2>{blog.title}</h2>
      <p style={{ lineHeight: '1.6', fontSize: '18px' }}>{blog.content}</p>
    </div>
  );
};

export default BlogDetail;

