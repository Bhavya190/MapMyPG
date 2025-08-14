import React, { useEffect, useState } from 'react';
import API from '../api/api';

function PGList() {
  const [pgs, setPgs] = useState([]);
  const [search, setSearch] = useState('');
  const [gender, setGender] = useState('');
  const [minRent, setMinRent] = useState('');
  const [maxRent, setMaxRent] = useState('');
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);

  const fetchPGs = async () => {
    let params = {};
    if (search) params.search = search;
    if (gender) params.gender = gender;
    if (minRent) params['rent__gte'] = minRent;
    if (maxRent) params['rent__lte'] = maxRent;
    params.page = page;

    try {
      const response = await API.get('pgs/', { params });
      setPgs(response.data.results);
      setPageCount(Math.ceil(response.data.count / 10));
    } catch (error) {
      setPgs([]);
    }
  };

  useEffect(() => {
    fetchPGs();
    // eslint-disable-next-line
  }, [search, gender, minRent, maxRent, page]);

  return (
    <div>
      <h2>Paying Guest Listings</h2>
      <div className="row mb-3">
        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Search by name, area, or city"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-2">
          <select className="form-select" value={gender} onChange={e => setGender(e.target.value)}>
            <option value="">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Unisex">Unisex</option>
          </select>
        </div>
        <div className="col-md-2">
          <input className="form-control" placeholder="Min Rent" type="number"
            value={minRent} onChange={e => setMinRent(e.target.value)} />
        </div>
        <div className="col-md-2">
          <input className="form-control" placeholder="Max Rent" type="number"
            value={maxRent} onChange={e => setMaxRent(e.target.value)} />
        </div>
      </div>

      <div className="row">
        {pgs.length === 0 && <p>No PG listings found.</p>}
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

      {/* Pagination */}
      <nav>
        <ul className="pagination">
          <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPage(page - 1)}>Previous</button>
          </li>
          {[...Array(pageCount).keys()].map(i => (
            <li key={i} className={`page-item ${page === i + 1 ? 'active' : ''}`}>
              <button className="page-link" onClick={() => setPage(i + 1)}>{i + 1}</button>
            </li>
          ))}
          <li className={`page-item ${page === pageCount ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPage(page + 1)}>Next</button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default PGList;
