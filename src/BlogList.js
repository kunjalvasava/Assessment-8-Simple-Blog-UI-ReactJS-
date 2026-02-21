import React from 'react';
import BlogCard from './BlogCard';

const BlogList = ({ blogs, onSelectBlog }) => {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
      {blogs.map(blog => (
        <BlogCard 
          key={blog.id} 
          blog={blog} 
          onClick={() => onSelectBlog(blog.id)} 
        />
      ))}
    </div>
  );
};

export default BlogList;