import React, { useEffect, useState } from 'react';
import API from '../api/api';

function Profile() {
  const [profile, setProfile] = useState({ username: '', email: '' });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get('profile/');
        setProfile(response.data);
      } catch (err) {
        alert('Failed to fetch profile.');
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="col-md-6 offset-md-3">
      <h2>User Profile</h2>
      <ul className="list-group">
        <li className="list-group-item">Username: {profile.username}</li>
        <li className="list-group-item">Email: {profile.email}</li>
      </ul>
    </div>
  );
}

export default Profile;
