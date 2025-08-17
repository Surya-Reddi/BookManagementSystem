import React,{useRef} from "react";

const BookItem = (prod)=>{
    const imgRef = useRef();
    const onImageError = () => imgRef.current.src="/fallback-image.png";
    let base64string;
    if(prod.photo){
    base64string = btoa(String.fromCharCode(...new Uint8Array(prod.photo.data.data)));
    }
    return (<div className="" style={{height:"auto",width:"250px",
    backgroundColor:"white",color:"black",borderColor:"black",boxShadow:"1px 1px 2px 2px black",borderRadius:"10px"
    ,textAlign:"center",marginRight:"4rem",marginTop:"3rem"}}>
    <img className="mt-1" ref={imgRef} src={`data:image/png;base64,${base64string}`} height="100px" width="auto" alt="no-image" onError={(e)=>{e.target.onerror=null;e.target.src=`default${Math.ceil(4*Math.random())}.webp`}} ></img>
    <h4 className="">{prod.name}</h4>
    <div className="" >
    <h6 className="ms-5" style={{float:"left"}}>author : {prod.author}</h6>
    <h6  className="ms-5" style={{float:"left"}}>Status : {prod.no_of_copies>0?"Available":"Not available"} </h6>
    <h6 className="ms-5" style={{float:"left"}}>Copies Available : {prod.no_of_copies}</h6>
    <div className="ms-5" style={{float:"left", clear:"both", marginTop:"10px"}}>
  <span style={{color:"#ffa500", fontSize:"18px"}}>
    {"★".repeat(Math.floor(prod.rating || 0))}
    {"☆".repeat(5 - Math.floor(prod.rating || 0))}
  </span>
  <span style={{marginLeft:"8px", color:"#666"}}>
    {prod.rating ? prod.rating.toFixed(1) : "No rating"}
  </span>

  <div style={{clear:"both", marginTop:"15px", marginBottom:"10px"}}>
  <button 
    onClick={() => window.open(prod.readingUrl, '_blank')}
    style={{
      backgroundColor: "#007bff",
      color: "white", 
      border: "none",
      padding: "8px 16px",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "14px"
    }}
    onMouseOver={(e) => e.target.style.backgroundColor = "#0056b3"}
    onMouseOut={(e) => e.target.style.backgroundColor = "#007bff"}
  >
    📖 Read Online
  </button>
</div>
</div>
    </div>

    </div>);
}
export default BookItem;