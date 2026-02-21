import React, { useState } from 'react';
import BlogList from './BlogList';
import BlogDetail from './BlogDetail';

const App = () => {
  // State for blog data
  const [blogs] = useState([
    { id: 1, title: 'Getting Started with React', excerpt: 'Learn the basics of React...', content: 'React is a library for building user interfaces. It uses components and JSX to create dynamic web apps.' },
    { id: 2, title: 'Mastering Props & State', excerpt: 'How to manage data in React...', content: 'Props are for passing data down, while state is for managing data within a component.' },
    { id: 3, title: 'The Power of SPAs', excerpt: 'Why single-page apps rule...', content: 'SPAs provide a seamless user experience by updating content without refreshing the entire page.' }
  ]);

  // State to track which blog is selected (null means show the list)
  const [selectedBlogId, setSelectedBlogId] = useState(null);

  const selectedBlog = blogs.find(blog => blog.id === selectedBlogId);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>My Tech Blog</h1>
      <hr />
      
      {/* Conditional Rendering Logic */}
      {selectedBlog ? (
        <BlogDetail blog={selectedBlog} onBack={() => setSelectedBlogId(null)} />
      ) : (
        <BlogList blogs={blogs} onSelectBlog={setSelectedBlogId} />
      )}
    </div>
  );
};

export default App;