function Navbar() {
    return (
        <div style={{
            border: '2px solid black',
            padding: '0px 45px',
            display: 'flex',
            justifyContent: 'space-between',
            alignContent: 'center'
        }}>
            <h1>React Pratice</h1>
            <nav style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems:'center',
                gap:'15px'
            }}>
                <a style={{textDecoration:'none'}} href="">Component</a>
                <a style={{textDecoration:'none'}} href="">Docs</a>
            </nav>
        </div>
    )
}
export default Navbar;