import React from 'react';

function Blog() {
  const posts = [
    {
      id: 1,
      title: "My Trip to Paris",
      excerpt: "Exploring the beautiful streets of Paris and visiting the iconic Eiffel Tower."
    },
    {
      id: 2,
      title: "Beach Vacation in Bali",
      excerpt: "Relaxing on the stunning beaches of Bali and experiencing the local culture."
    },
    {
      id: 3,
      title: "Hiking in the Swiss Alps",
      excerpt: "An adventure through the breathtaking landscapes of the Swiss Alps."
    }
  ];

  return (
    <section id="blog" style={{ padding: '40px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <h2 style={{ marginBottom: '30px' }}>Latest Blog Posts</h2>
        <div style={{ display: 'grid', gap: '20px' }}>
          {posts.map(post => (
            <div key={post.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '5px' }}>
              <h3 style={{ marginBottom: '10px' }}>{post.title}</h3>
              <p>{post.excerpt}</p>
              <a href="#" style={{ color: '#0066cc', textDecoration: 'none', marginTop: '10px', display: 'inline-block' }}>
                Read More
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;