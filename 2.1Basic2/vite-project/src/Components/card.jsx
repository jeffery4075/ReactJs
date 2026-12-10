function Card() {
    return (
        <div style={{
            border: '2px solid brown',
            width: '250px',
            height: '350px',
            display: 'flex',
            flexDirection: 'column',
            padding: '50px 8px',
            justifyContent: 'center',
            alignItems:'center'
        }}>
            <img src="avengers.jpg" alt="" style={{ width: '180px', height: '210px' }} />
            <h2>Avengers:Doomsday</h2>
            <p>Avengers: Doomsday is an upcoming Marvel Cinematic Universe (MCU) superhero film directed by Anthony and Joe Russo,
                scheduled for U.S. theatrical release on December 18, 2026, with a premiere at the Intuit Dome on December 14, 2026.
            </p>
        </div>
    )
}
export default Card;