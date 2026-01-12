// src/Home.js
import React from 'react';

function Home() {
    const token = localStorage.getItem('token');
    return (
        <div>
            <h2>Home</h2>
            {token
                ? <p>You are logged in. Your token is: {token}</p>
                : <p>Please log in to view this page.</p>}
        </div>
    );
}

export default Home;
