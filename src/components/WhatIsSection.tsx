import React from 'react';

const features = [
    { id: 1, text: "They're not a better-for-you alternative.", rotate: -10 },
    { id: 2, text: "They're flavor's physical form!", rotate: 5 },
    { id: 3, text: "They're just tasty crunchy little guys.", rotate: -5 },
    { id: 4, text: "edible swim noodle", rotate: 10 },
    // Added one more to match reference length if needed, or stick to 4. 
    // Reference image has 5 items. I'll stick to 4 and visual style.
];

const colors = ['#A8E6A3', '#FFDAB9', '#E6E6FA', '#FFFACD'];

const WhatIsSection: React.FC = () => {
    return (
        <div style={{
            width: '100%',
            backgroundColor: '#C1F0C1', // Light Green
            padding: '10px 20px',
            textAlign: 'center',
            borderTop: '3px solid black',
            borderBottom: '3px solid black',
            overflow: 'hidden'
        }}>
            <h2 style={{
                fontSize: '4rem',
                marginBottom: '5px', // Reduced from 10px
                fontFamily: "'Arial Rounded MT Bold', sans-serif"
            }}>
                What is a <span style={{ display: 'inline-block' }}>kittyandthewoofgang?</span>
            </h2>

            <div className="slider" style={{ marginBottom: '10px', width: '100%', overflow: 'hidden' }}>
                <div className="slider-track" style={{ gap: '0px', paddingLeft: '10px', display: 'flex', width: 'max-content', animation: 'slide 20s linear infinite' }}>
                    {/* Loop features multiple times to ensure seamless infinite scroll */}
                    {[...features, ...features, ...features].map((feature, index) => (
                        <div key={`${feature.id}-${index}`} style={{
                            position: 'relative',
                            width: '450px',
                            height: '450px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transform: `rotate(${feature.rotate}deg)`,
                            flexShrink: 0
                        }}>
                            {/* Flattened Paw/Bean Shape */}
                            <svg
                                viewBox="0 0 512 512"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    filter: 'drop-shadow(2px 2px 0px rgba(0,0,0,1))',
                                    overflow: 'visible'
                                }}
                            >
                                <g
                                    fill={colors[index % colors.length]}
                                    stroke="black"
                                    strokeWidth="15"
                                >
                                    <path d="M324.5,282.26c-11.49-19.8-36.22-33.5-64.9-33.5s-53.41,13.7-64.9,33.5c-20.53,9.58-33.5,23.62-33.5,33.5,0,28.87,44.05,52.27,98.4,52.27s98.4-23.4,98.4-52.27c0-15.66-12.97-29.7-33.5-39.28Z" />
                                    <ellipse cx="295.77" cy="176.77" rx="38.75" ry="29.72" transform="translate(55.53 423.78) rotate(-76.66)" />
                                    <ellipse cx="212.93" cy="176.77" rx="29.72" ry="38.75" transform="translate(-35.04 53.89) rotate(-13.34)" />
                                    <ellipse cx="148.91" cy="240.32" rx="26.12" ry="34.05" transform="translate(-100.21 106.65) rotate(-30)" />
                                    <ellipse cx="363.09" cy="231.51" rx="34.05" ry="26.12" transform="translate(-18.94 430.2) rotate(-60)" />
                                </g>
                            </svg>

                            {/* Text Overlay - Tighter constraints to fit the 'bean' body */}
                            <div style={{
                                position: 'absolute',
                                top: '62%', // Moved down to center better in the bean/pad
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '180px',
                                textAlign: 'center',
                                fontSize: '1rem', // Slightly smaller to ensure fit
                                fontWeight: 'bold',
                                lineHeight: '1.1',
                                color: 'black',
                                zIndex: 1,
                                pointerEvents: 'none',
                                // Keep text rotation subtle relative to container
                            }}>
                                {feature.text}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <button style={{
                backgroundColor: '#FFFCD6', // Yellow
                border: '3px solid black',
                borderRadius: '50px',
                padding: '15px 50px',
                fontSize: '2rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '4px 4px 0px black',
                transition: 'transform 0.1s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                margin: '0 auto',
                maxWidth: '90%'
            }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translate(-2px, -2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translate(0, 0)'}
            >
                A GREAT WAY TO SPEND TIME!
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

export default WhatIsSection;
