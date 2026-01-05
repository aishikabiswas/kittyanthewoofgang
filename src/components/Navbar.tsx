import React from 'react';

const Navbar: React.FC = () => {
    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px 50px',
            position: 'relative',
            zIndex: 10
        }}>
            <div style={{
                fontSize: '3rem',
                fontWeight: 'bold',
                letterSpacing: '1px'
            }}>
                WELCOME
            </div>

            <div style={{
                backgroundColor: '#FFFCD6',
                border: '3px solid black',
                borderRadius: '50px',
                padding: '10px 30px',
                display: 'flex',
                gap: '30px',
                fontSize: '1.8rem',
                fontWeight: 'bold',
                boxShadow: '4px 4px 0px black'
            }}>
                <a href="#" style={{ textDecoration: 'none', color: 'black' }}>Shop</a>
                <a href="#" style={{ textDecoration: 'none', color: 'black' }}>Stores</a>
                <a href="#" style={{ textDecoration: 'none', color: 'black' }}>Cart</a>
            </div>
        </nav>
    );
};

export default Navbar;
