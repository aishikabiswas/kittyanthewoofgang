import React from 'react';

// Mock product data
const products = [
    { id: 1, name: 'Golden Hoodie', img: '/assets/dog_in_hoodie_1767606456436.png' },
    { id: 2, name: 'Cool Shades', img: '/assets/cat_in_sunglasses_1767606475034.png' },
    { id: 3, name: 'Cozy Knit', img: '/assets/frenchie_in_sweater_1767606501409.png' },
    { id: 4, name: 'Summer Floral', img: '/assets/cat_in_dress_1767607338952.png' },
    { id: 5, name: 'Fancy Tux', img: '/assets/dog_in_tuxedo_1767607357168.png' },
    { id: 6, name: 'Street Style', img: '/assets/dog_in_hoodie_1767606456436.png' },
];

const ProductsSection: React.FC = () => {
    // Check if we have enough items to loop seamlessly. If few, duplicate more.
    const loopProducts = [...products, ...products, ...products];

    return (
        <div style={{
            width: '100%',
            backgroundColor: '#AEE6FA',
            padding: '50px 0',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            overflow: 'hidden'
        }}>
            <h2 style={{
                fontSize: '2.5rem',
                marginBottom: '40px',
                maxWidth: '800px',
                padding: '0 20px'
            }}>
                Our Cute Outfits Come in Awesome Styles. Woof!
            </h2>

            <div className="slider" style={{ marginBottom: '60px' }}>
                <div className="slider-track" style={{ gap: '40px', paddingLeft: '20px' }}>
                    {loopProducts.map((product, index) => (
                        <div key={`${product.id}-${index}`} style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            flexShrink: 0,
                            width: '250px'
                        }}>
                            <div
                                className="bobbing-item"
                                style={{
                                    width: '100%',
                                    height: '300px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    position: 'relative',
                                    animationDelay: `${(index % 3) * 0.5}s`
                                }}
                            >
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    style={{
                                        height: '200px',
                                        objectFit: 'contain',
                                        mixBlendMode: 'multiply',
                                        filter: 'drop-shadow(5px 5px 5px rgba(0,0,0,0.1))',
                                        border: '5px solid black',
                                        borderRadius: '20px'
                                    }}
                                />
                                {/* <span style={{
                                    position: 'absolute',
                                    bottom: '15%',
                                    fontSize: '1.2rem',
                                    fontWeight: 'bold',
                                    maxWidth: '80%'
                                }}>
                                    kittyandthewoofgang
                                </span> */}
                                <span style={{
                                    position: 'absolute',
                                    bottom: '5%',
                                    fontSize: '1rem',
                                    border: '4px solid black',
                                    borderRadius: '10px',
                                    padding: '6px 8px',
                                    backgroundColor: '#EBCFE5'
                                }}>
                                    {product.name}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <button style={{
                backgroundColor: '#FFFCD6',
                border: '3px solid black',
                borderRadius: '50px',
                padding: '15px 40px',
                fontSize: '2rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '4px 4px 0px black',
                transition: 'transform 0.1s',
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                zIndex: 10
            }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translate(-2px, -2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translate(0, 0)'}
            >
                SHOP OUR COLLECTION!
                <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#000',
                    color: '#FFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem'
                }}>
                    🛒
                </div>
            </button>

        </div>
    );
};

export default ProductsSection;
