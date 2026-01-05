import React from 'react';

const InfoSection: React.FC = () => {
    return (
        <div style={{
            width: '100%',
            backgroundColor: '#FFFCD6', // Light yellow from reference
            padding: '80px 20px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            justifyContent: 'center'
        }}>
            {/* Background Pill Shapes (Decorative) */}
            <div style={{
                position: 'absolute',
                top: '10%',
                left: '10%',
                width: '100px',
                height: '200px',
                borderRadius: '50px',
                background: 'linear-gradient(135deg, #f0f0c0 0%, #e0e0b0 100%)',
                transform: 'rotate(20deg)',
                boxShadow: '10px 10px 20px rgba(0,0,0,0.1)',
                zIndex: 0
            }} />
            <div style={{
                position: 'absolute',
                bottom: '10%',
                right: '15%',
                width: '120px',
                height: '220px',
                borderRadius: '60px',
                background: 'linear-gradient(135deg, #f0f0c0 0%, #e0e0b0 100%)',
                transform: 'rotate(-15deg)',
                boxShadow: '-10px 10px 20px rgba(0,0,0,0.1)',
                zIndex: 0
            }} />

            <div style={{
                maxWidth: '1200px',
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '60px',
                zIndex: 1
            }}>

                {/* Left Side: Image + Warning */}
                <div style={{ position: 'relative', transform: 'rotate(-5deg)' }}>
                    {/* Main Image */}
                    <img
                        src="/assets/dog_in_hoodie_1767606456436.png"
                        alt="Cool Dog"
                        style={{
                            width: '400px',
                            height: 'auto',
                            objectFit: 'contain',
                            filter: 'drop-shadow(10px 10px 0px rgba(0,0,0,0.1))'
                        }}
                    />
                    {/* Warning Label */}
                    <div style={{
                        position: 'absolute',
                        bottom: '20px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        backgroundColor: '#FFFCD6',
                        border: '4px solid black',
                        padding: '10px 20px',
                        fontWeight: 'bold',
                        fontSize: '1.2rem',
                        whiteSpace: 'nowrap',
                        boxShadow: '5px 5px 0px black'
                    }}>
                        WARNING: EXTREME CUTENESS
                    </div>
                </div>

                {/* Right Side: Text Content */}
                <div style={{ flex: 1, minWidth: '300px', maxWidth: '600px' }}>
                    <h2 style={{
                        fontSize: '3.5rem',
                        lineHeight: '1.1',
                        marginBottom: '30px'
                    }}>
                        Your Pet's Style Will Never Be The Same!!
                    </h2>

                    <p style={{
                        fontSize: '1.5rem',
                        marginBottom: '40px',
                        lineHeight: '1.4'
                    }}>
                        We made <strong>kittyandthewoofgang</strong> with the simple belief that pet clothes could be more interesting.
                        We checked the legal records and discovered there is no legislation saying dog hoodies must only be plain grey,
                        and even if it did, we wouldn't care!
                    </p>

                    <p style={{
                        fontSize: '1.5rem',
                        marginBottom: '40px',
                        lineHeight: '1.4'
                    }}>
                        We believe your favorite furry friend can blow your mind even harder when atop airy, crunchy, baked... wait, no, when wearing
                        <strong> totally radical outfits</strong>.
                    </p>

                    <button style={{
                        backgroundColor: '#C1F0C1', // Light green
                        border: '3px solid black',
                        borderRadius: '50px',
                        padding: '15px 50px',
                        fontSize: '2rem',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: '4px 4px 0px black',
                        transition: 'transform 0.1s'
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translate(-2px, -2px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translate(0, 0)'}
                    >
                        STORE LOCATOR
                    </button>
                </div>

            </div>
        </div>
    );
};

export default InfoSection;
