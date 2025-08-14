import React, { useEffect, useState } from 'react';
import API from '../api/api';

function MyPGs() {
  const [pgs, setPgs] = useState([]);

  useEffect(() => {
    const fetchMyPGs = async () => {
      try {
        const response = await API.get('pgs/my_pgs/');
        setPgs(response.data.results || response.data);
      } catch (err) {
        setPgs([]);
      }
    };
    fetchMyPGs();
  }, []);

  return (
    <div>
      <h2>My PG Listings</h2>
      {pgs.length === 0 && <p>No PG listings found.</p>}
      <div className="row">
        {pgs.map(pg => (
          <div key={pg.id} className="col-md-4 mb-3">
            <div className="card h-100">
              {pg.images && (
                <img src={`http://localhost:8000${pg.images}`} className="card-img-top" alt={pg.name} />
              )}
              <div className="card-body">
                <h5 className="card-title">{pg.name}</h5>
                <p className="card-text">{pg.area}, {pg.city}, {pg.state}</p>
                <p className="card-text">Rent: ₹{pg.rent}</p>
                <p className="card-text">Gender: {pg.gender}</p>
                <p className="card-text">{pg.description.substring(0, 60)}...</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyPGs;
