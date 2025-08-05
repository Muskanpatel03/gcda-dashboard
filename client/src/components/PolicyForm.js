import React, { useState } from 'react';
import axios from 'axios';

const PolicyForm = ({ onUpload }) => {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('');
  const [pdf, setPdf] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append('title', title);
    form.append('status', status);
    form.append('pdf', pdf);

    try {
      await axios.post('http://localhost:5000/api/policies/upload', form);
      alert('Uploaded!');
      setTitle('');
      setStatus('');
      setPdf(null);
      onUpload();
    } catch (err) {
      alert('Upload failed');
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        placeholder="Policy Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="form-control mb-2"
      />
      <input
        type="text"
        placeholder="Status"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        required
        className="form-control mb-2"
      />
      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setPdf(e.target.files[0])}
        required
        className="form-control mb-2"
      />
      <button className="btn btn-primary">Upload Policy</button>
    </form>
  );
};

export default PolicyForm;
