import React,{useState,useRef,useEffect} from 'react'

function Navbar() {
  const [focu,setFocu]=useState(false)
  const inpu=useRef(null)
  useEffect(()=>{
  document.addEventListener("keydown",(e)=>{
    if(e.ctrlKey && e.key.toLowerCase()==='k'){
      e.preventDefault();
      setFocu(true);
      inpu.current.focus()
  }
  })
  document.removeEventListener("keydown",(e)=>{
    if(e.ctrlKey && e.key.toLowerCase()==='k'){
      e.preventDefault();
      setFocu(true);
      inpu.current.focus()
  }
  })
},[]);
  return (
    <div className='Navbar'>
    <div>
      <i style={{height:"50px",color: "rgb(179, 179, 179)"}} className="fa-brands fa-spotify"></i>
      <i className="fa-sharp fa-light fa-magnifying-glass" style={{color: "rgb(179, 179, 179)"}}></i>
      <input onFocus={()=>{setFocu(true)}} onBlur={()=>{setFocu(false)}} ref={inpu} type="search" className='input' style={{borderColor:focu?"white":'black'}} width="474px" placeholder={focu?'What do you want to play? ':'What do you want to play?'} />
    </div>
    <div className="navr">
      <a className='Nava' href="https://www.spotify.com/in-en/premium/">Premium</a>
      <a className='Nava' href="https://support.spotify.com/in-en/#_gl=1*1gl02tf*_gcl_au*MTUxMTQ2Nzg3NC4xNzcxNzUwNTI0">Support</a>
      <a className='Nava' href="https://www.spotify.com/in-en/download/windows/">Download</a>
      <div style={{background: "white",width: "1px",height: "25px",margin: "0 16px"}}></div>
      <a className='Nava' href="https://open.spotify.com/download"><span><i className="fa-solid fa-arrow-down" style={{color: "rgb(179, 179, 179)"}}></i></span> Install App<span></span></a>
    </div>
    </div>
  )
}

export default Navbar
