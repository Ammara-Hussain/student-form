import React, { useState, useEffect } from 'react';

function UsersEffect() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users') //
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        return response.json(); // Response ko JSON mein convert karta hai
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []); //[cite: 14, 15]

  if (loading) {
    return <p style={{ textAlign: 'center', marginTop: '30px' }}>Loading users...</p>;
  }

  if (error) {
    return <p style={{ textAlign: 'center', marginTop: '30px', color: 'red' }}>Error: {error}</p>;
  }

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1 style={{ fontSize: '42px', marginBottom: '25px' }}>Users List</h1>

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            borderBottom: '1px solid #555',
            padding: '18px 10px',
            maxWidth: '900px',
            margin: '0 auto',
          }}
        >
          <h3 style={{ margin: '0 0 10px 0' }}>{user.name}</h3>
          <p style={{ margin: '4px 0' }}>Email: {user.email}</p>
          <p style={{ margin: '4px 0' }}>City: {user.address.city}</p>
        </div>
      ))}
    </div>
  );
}

export default UsersEffect;