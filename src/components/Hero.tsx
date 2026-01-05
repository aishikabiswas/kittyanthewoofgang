import React from 'react';

// Images copied to public/assets
const Hero: React.FC = () => {
    return (
        <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            width: '100%',
            minHeight: '600px',
            overflow: 'hidden'
        }}>
            {/* Central Logo Text */}
            <h1 style={{
                fontSize: '8rem',
                margin: '0',
                color: '#FFFCD6',
                textShadow: `
          -3px -3px 0 #000,  
          3px -3px 0 #000,
          -3px 3px 0 #000,
          3px 3px 0 #000,
          8px 8px 0px rgba(0,0,0,0.2)
        `,
                zIndex: 5,
                textAlign: 'center',
                padding: '0 20px'
            }}>
                kittyandthewoofgang
            </h1>

            <h2 style={{
                fontSize: '3rem',
                fontWeight: 'bold',
                marginTop: '20px',
                zIndex: 5,
                textAlign: 'center'
            }}>
                Trendy Clothing<br />
                for Cool Pets.
            </h2>

            {/* Floating Pet Images */}
            {/* Top Left - Dog in Hoodie */}
            <img src="/assets/dog_in_hoodie_1767606456436.png" className="floating" alt="dog in hoodie" style={{
                position: 'absolute',
                top: '10%',
                left: '10%',
                width: '150px',
                animationDelay: '0s',
                mixBlendMode: 'multiply'
            }} />

            {/* Top Right - Cat in Sunglasses */}
            <img src="/assets/cat_in_sunglasses_1767606475034.png" className="floating" alt="cat in sunglasses" style={{
                position: 'absolute',
                top: '10%',
                right: '10%',
                width: '140px',
                animationDelay: '1s',
                mixBlendMode: 'multiply'
            }} />

            {/* Bottom Left - Frenchie in Sweater */}
            <img src="/assets/frenchie_in_sweater_1767606501409.png" className="floating" alt="frenchie in sweater" style={{
                position: 'absolute',
                bottom: '10%',
                left: '15%',
                width: '160px',
                animationDelay: '2s',
                mixBlendMode: 'multiply'
            }} />

            {/* Bottom Right - Dog in Hoodie (Repeated/Rotated) */}
            <img src="/assets/dog_in_hoodie_1767606456436.png" className="floating" alt="dog in hoodie" style={{
                position: 'absolute',
                bottom: '15%',
                right: '15%',
                width: '130px',
                transform: 'scaleX(-1)', // Flip horizontally for variety
                animationDelay: '3s',
                mixBlendMode: 'multiply'
            }} />

            {/* Center Left - Cat (Small) */}
            <img src="/assets/cat_in_sunglasses_1767606475034.png" className="floating" alt="cat small" style={{
                position: 'absolute',
                top: '40%',
                left: '25%',
                width: '100px',
                animationDelay: '4s',
                mixBlendMode: 'multiply'
            }} />

            {/* Center Right - Frenchie (Small) */}
            <img src="/assets/frenchie_in_sweater_1767606501409.png" className="floating" alt="frenchie small" style={{
                position: 'absolute',
                top: '35%',
                right: '25%',
                width: '110px',
                transform: 'rotate(10deg)',
                animationDelay: '1.5s',
                mixBlendMode: 'multiply'
            }} />

            {/* Extra Images for Fuller Background */}

            {/* Top Center-Left */}
            <img src="/assets/cat_in_sunglasses_1767606475034.png" className="floating" alt="cat extra" style={{
                position: 'absolute',
                top: '5%',
                left: '40%',
                width: '80px',
                transform: 'rotate(-15deg)',
                animationDelay: '0.5s',
                mixBlendMode: 'multiply',
                opacity: 0.8
            }} />

            {/* Bottom Center-Left */}
            <img src="/assets/dog_in_hoodie_1767606456436.png" className="floating" alt="dog extra" style={{
                position: 'absolute',
                bottom: '25%',
                left: '5%',
                width: '90px',
                transform: 'rotate(20deg)',
                animationDelay: '2.5s',
                mixBlendMode: 'multiply',
                opacity: 0.9
            }} />

            {/* Extreme Right Middle */}
            <img src="/assets/frenchie_in_sweater_1767606501409.png" className="floating" alt="frenchie extra" style={{
                position: 'absolute',
                top: '55%',
                right: '5%',
                width: '100px',
                transform: 'rotate(-45deg)',
                animationDelay: '1.2s',
                mixBlendMode: 'multiply'
            }} />

            {/* Extreme Left Middle */}
            <img src="/assets/dog_in_hoodie_1767606456436.png" className="floating" alt="dog extra 2" style={{
                position: 'absolute',
                top: '60%',
                left: '-2%',
                width: '110px',
                transform: 'rotate(30deg)',
                animationDelay: '3.5s',
                mixBlendMode: 'multiply'
            }} />

        </div>
    );
};

export default Hero;
