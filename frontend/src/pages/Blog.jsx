import React, { useState, useEffect } from 'react';
import { getPosts, createPost, deletePost } from '../api/postApi';
import { useAuth } from '../context/AuthContext';

const Blog = () => {
  const { user } = useAuth(); // getting logged in user
  const [posts, setPosts] = useState([]);
  const [formData, setFormData] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const data = await getPosts();
      setPosts(data);
    } catch (error) {
      console.error('Failed to fetch posts', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert('You must be logged in to post.');
    
    try {
      const newPost = await createPost(formData);
      setPosts([newPost, ...posts]);
      setFormData({ title: '', content: '' });
    } catch (error) {
      console.error('Failed to create post', error);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure you want to delete this post?")) return;
    
    try {
      await deletePost(id);
      setPosts(posts.filter((post) => post._id !== id));
    } catch (error) {
      console.error('Failed to delete post', error);
      alert('Error deleting post. Make sure you are the author.');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10 min-h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-10 border-b pb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Community Blog</h1>
        <p className="text-gray-500 text-lg">Read updates, share thoughts, and connect.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Main Feed */}
        <div className="md:col-span-2 space-y-8">
          {posts.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-lg border border-gray-200">
              <span className="text-4xl mb-4 block">📭</span>
              <p className="text-gray-500">No posts yet. Be the first to write something!</p>
            </div>
          ) : (
            posts.map(post => (
              <article key={post._id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">{post.title}</h2>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="font-medium text-gray-700">{post.authorName}</span>
                      <span>•</span>
                      <time>{new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</time>
                    </div>
                  </div>
                  {user && user._id === post.user && (
                    <button 
                      onClick={() => handleDelete(post._id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1"
                      title="Delete post"
                    >
                      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                  )}
                </div>
                <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
                  {post.content}
                </div>
              </article>
            ))
          )}
        </div>

        {/* Sidebar / Create Post */}
        <div className="md:col-span-1">
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 sticky top-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Write a Post</h3>
            
            {user ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter post title..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                  <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="What's on your mind? (Formatting is preserved)"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors shadow-sm"
                >
                  Publish Post
                </button>
              </form>
            ) : (
              <div className="text-center py-6 bg-white rounded border border-gray-200">
                <p className="text-gray-600 mb-4">You must be logged in to create a post.</p>
                <a href="/login" className="inline-block bg-blue-600 text-white px-4 py-2 rounded font-medium hover:bg-blue-700 transition">
                  Log in
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;