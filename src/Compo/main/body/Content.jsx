import React from 'react'
import {Route,Routes,Link} from 'react-router-dom';
import Trend from './Trend';
import Tshow from './Tshow';
import Popular from './Popular';
import Img from './Img.png'
function Content() {
    const Trending=[
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
        {Imag:Img ,Lab:"5-7" ,Text:"Karan Ajula,Mxrci",sr:"https://open.spotify.com/album/4dXcuXW8WwIL72AdynEorK?highlight=spotify:track:6PRFDCNAMLeSZimkPGrKMG"},
    ]
    return (
    <Routes>
        <Route path="/" element={<div>
        <div className='Content'>
        <div className='list'><span className='list2'>Trending Songs</span> <Link className='list1' style={{textDecoration: "none"}} to="/trending">Show all</Link></div>
    <div className="Trending">
      {Trending.map((e,i)=>(<Trend key={i} bradius="10px" Img={e.Imag} lab={e.Lab} src={e.sr} text={e.Text}/>))}
    </div>
        <div className='list'><span className='list2'>Popular artists</span><Link className='list1' style={{textDecoration: "none"}} to="/popular">Show all</Link></div>
    <div className="Trending">
        {Trending.map((e,i)=>(<Trend key={i} bradius="50%" Img={e.Imag} lab={e.Lab} src={e.sr} text={e.Text}/>))}
    </div>
    </div>
    </div>}/>
        <Route path="/trending" element={<Tshow data={Trending}/>}/>    
        <Route path="/popular" element={<Popular data={Trending}/>}/>    
    </Routes>
  )
}

export default Content
