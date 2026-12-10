function Navbar() {
    return (
        <div style={{
            border: '2px solid black',
            display:'flex',
            justifyContent:'space-between',
            alignItems:'center',
            padding:'8px'
            
        }}>
            <h1>Marvel</h1>
            <nav style={{display:'flex',padding:'12px', justifyContent:'space-between',
                alignContent:'center',gap:'15px'
             }}>
                <a style={{textDecoration:'none'}} href="">Home</a>
                <a style={{}} href="">About</a>
                <a style={{}} href="">Menu</a>
                <a style={{}} href="">Contact</a>
            </nav>
        </div>
    )
}

export default Navbar;