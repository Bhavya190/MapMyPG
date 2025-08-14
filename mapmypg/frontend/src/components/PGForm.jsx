import React, { useState } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';

function PGForm() {
  const [formData, setFormData] = useState({
    name: '', address: '', area: '', city: '', state: '',
    contact_no: '', email: '', gender: 'Male', images: null,
    year_of_establishment: '', rent: '', description: '', facilities: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  const handleFileChange = e => {
    setFormData(prev => ({ ...prev, images: e.target.files[0] }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }
    try {
      await API.post('pgs/', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      navigate('/pgs');
    } catch (err) {
      setError('Failed to add PG. Please check your inputs.');
    }
  };

  return (
    <div className="col-md-8 offset-md-2">
      <h2>Add Paying Guest</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        {/* Repeat for all model fields */}
        <div className="mb-3"><label>Name</label><input className="form-control" name="name" value={formData.name} onChange={handleChange} required /></div>
        <div className="mb-3"><label>Address</label><input className="form-control" name="address" value={formData.address} onChange={handleChange} required /></div>
        <div className="mb-3"><label>Area</label><input className="form-control" name="area" value={formData.area} onChange={handleChange} required /></div>
        <div className="mb-3"><label>City</label><input className="form-control" name="city" value={formData.city} onChange={handleChange} required /></div>
        <div className="mb-3"><label>State</label><input className="form-control" name="state" value={formData.state} onChange={handleChange} required /></div>
        <div className="mb-3"><label>Contact Number</label><input className="form-control" name="contact_no" value={formData.contact_no} onChange={handleChange} required /></div>
        <div className="mb-3"><label>Email</label><input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} required /></div>
        <div className="mb-3"><label>Gender</label>
          <select className="form-select" name="gender" value={formData.gender} onChange={handleChange}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Unisex">Unisex</option>
          </select>
        </div>
        <div className="mb-3"><label>Image</label><input type="file" className="form-control" name="images" onChange={handleFileChange} required /></div>
        <div className="mb-3"><label>Year of Establishment</label><input className="form-control" name="year_of_establishment" value={formData.year_of_establishment} onChange={handleChange} required /></div>
        <div className="mb-3"><label>Rent (₹)</label><input type="number" className="form-control" name="rent" value={formData.rent} onChange={handleChange} required /></div>
        <div className="mb-3"><label>Description</label><textarea className="form-control" name="description" value={formData.description} onChange={handleChange} required /></div>
        <div className="mb-3"><label>Facilities</label><textarea className="form-control" name="facilities" value={formData.facilities} onChange={handleChange} /></div>
        <button className="btn btn-success" type="submit">Add PG</button>
      </form>
    </div>
  );
}

export default PGForm;
