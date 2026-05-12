import React from 'react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 min-h-[80vh]">
      <h1 className="text-4xl font-extrabold text-blue-900 mb-6">About Our Community</h1>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-6 text-gray-700 leading-relaxed text-lg">
        <p>
          Welcome to our slice of the internet! We started this platform with a simple idea: 
          to create a safe, engaging, and collaborative space where people can share their stories and ideas.
        </p>
        
        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Our Mission</h2>
        <p>
          We believe that everybody has a unique voice. Whether you're here to write long-form tutorials, 
          share daily updates, or just read what others are up to, our mission is to empower you 
          to connect authentically with others.
        </p>

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Community Guidelines</h2>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li><strong>Be Respectful:</strong> Treat everyone with kindness and empathy.</li>
          <li><strong>Share Freely:</strong> Don't be afraid to post your thoughts or ask questions.</li>
          <li><strong>Stay Constructive:</strong> Criticism should be helpful, not harmful.</li>
        </ul>

        <div className="mt-10 p-6 bg-blue-50 border border-blue-100 rounded-lg text-center">
          <p className="font-semibold text-blue-800">
            Ready to join the conversation? Head over to the <a href="/blog" className="underline text-blue-600">Blog</a> and drop your first post!
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;