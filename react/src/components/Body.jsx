function Body(){
    return(
        <div style={{background:"#f8f9fd",fontFamily:"sans-serif", height:"400px",border:"3px solid #f1f2f4"}}>
            <div style={{display:"flex", justifyContent:"space-between"}}>
                <div style={{paddingLeft:"150px",alignContent:"center"}}>
                    <h1>Learn React by building <br/> Components</h1>
                    <p>Five small components to build,from a button to a modal, Try each demo, then <br/> write your own version</p>
                </div>
                <div style={{background:"#ffffff", height:"300px" , width: "500px",marginTop:"50px",marginRight:"100px", border:"2px solid #d1d3e4", borderRadius:"20px"}}>
                    <div style={{background:"#3045c5",height:"70px" ,width:"450px", margin:"auto", marginTop:"10px", border:"3px solid #d1d3e4", borderRadius:"10px"} }></div>
                    <div style={{display:"flex", gap:"20px",justifyContent:"center", marginTop:"10px"}}>
                        <div style={{background:"#e2e7fb",width:"130px",height: "170px", border:"3px solid #d1d3e4", borderRadius:"10px"}}></div>
                        <div style={{background:"#f0f3fa",width:"130px",height: "80px", border:"3px solid #d1d3e4", borderRadius:"10px"}}></div>
                        <div style={{background:"#f0f3fa",width:"130px",height: "80px", border:"3px solid #d1d3e4", borderRadius:"10px"}}></div>
                    </div>
                    <div style={{background:"#e2e7fb",width:"290px",height: "70px", border:"3px solid #d1d3e4", borderRadius:"10px",marginLeft:"180px",marginTop:"-80px"}}>
                        <div style={{background:"#3045c5",height:"40px" ,width:"70px", margin:"auto", marginTop:"10px", border:"3px solid #d1d3e4", borderRadius:"10px"}}></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Body