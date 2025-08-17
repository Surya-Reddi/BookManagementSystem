import React, { useState } from 'react';

const AddMyBook = () => {
  const [book, setBook] = useState({
    title: '',
    author: '',
    status: 'finished', // finished, reading, want-to-read
    rating: 0,
    review: '',
    progress: 100 // percentage
  });

 const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    const response = await fetch('http://localhost:5000/personal-books/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${JSON.parse(localStorage.getItem('libstudent')).token}`
      },
      body: JSON.stringify(book)
    });
    
    const result = await response.json();
    
    if (result.success) {
      alert('Book successfully added to your library!');
      // Reset form
      setBook({
        title: '',
        author: '',
        status: 'finished',
        rating: 0,
        review: '',
        progress: 100
      });
    } else {
      alert('Error adding book: ' + result.message);
    }
  } catch (error) {
    console.log('Error:', error);
    alert('Error adding book to library');
  }
};

  return (
    <div className="container mt-4">
      <h2>Add Book to My Library</h2>
      <form onSubmit={handleSubmit} style={{maxWidth: '500px'}}>
        <div className="mb-3">
          <label className="form-label">Book Title</label>
          <input 
            type="text" 
            className="form-control"
            value={book.title}
            onChange={(e) => setBook({...book, title: e.target.value})}
            required
          />
        </div>
        
        <div className="mb-3">
          <label className="form-label">Author</label>
          <input 
            type="text" 
            className="form-control"
            value={book.author}
            onChange={(e) => setBook({...book, author: e.target.value})}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Reading Status</label>
          <select 
            className="form-control"
            value={book.status}
            onChange={(e) => setBook({...book, status: e.target.value})}
          >
            <option value="finished">Finished Reading</option>
            <option value="reading">Currently Reading</option>
            <option value="want-to-read">Want to Read</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Your Rating</label>
          <select 
            className="form-control"
            value={book.rating}
            onChange={(e) => setBook({...book, rating: parseInt(e.target.value)})}
          >
            <option value={0}>No Rating</option>
            <option value={1}>⭐ 1 Star</option>
            <option value={2}>⭐⭐ 2 Stars</option>
            <option value={3}>⭐⭐⭐ 3 Stars</option>
            <option value={4}>⭐⭐⭐⭐ 4 Stars</option>
            <option value={5}>⭐⭐⭐⭐⭐ 5 Stars</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Your Review</label>
          <textarea 
            className="form-control"
            rows={3}
            value={book.review}
            onChange={(e) => setBook({...book, review: e.target.value})}
            placeholder="What did you think about this book?"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Add to My Library
        </button>
      </form>
    </div>
  );
};

export default AddMyBook;