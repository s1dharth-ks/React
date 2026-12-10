function Navbar(){
    return(
        <div style={{display:"flex",justifyContent:"space-between", margin:"10px",fontFamily:"sans-serif", height:"50px"}}>
            <h1>React Practice</h1>
            <nav style={{display:"flex",gap:"7px",alignItems:"center", }}>
                <a href="" style={{textDecoration:"none", color:"black", }}>components</a>
                <a href="" style={{textDecoration:"none", color:"black",}}>Docs</a>
            </nav>
        </div>
    )
}

export default Navbar