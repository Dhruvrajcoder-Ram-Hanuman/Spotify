import React,{useState} from 'react'

const Trend=(props) =>{
  const [cl,setCl]=useState(null);

  return (
    <div className='Trend hov'><a style={{textDecoration:"none"}} href={props.src}>
        <div onMouseEnter={()=>{setCl("play")}} onMouseLeave={()=>{setCl(null)}} className="butt">
      <img style={{borderRadius:props.bradius ,marginBottom:'10px'}} src={props.Img} alt="song" />
      {cl?<button className={cl}><i style={{fontSize:"20px"}} className="fa-solid fa-play"></i></button>:" "}
      <h5 className='hov' style={{color:'white'}}>{props.lab}</h5>
      <p className='hov' style={{color:'grey'}}>{props.text}</p></div></a>
    </div>
  )
}

export default Trend
