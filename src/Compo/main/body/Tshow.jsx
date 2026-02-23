import React from 'react'
import Trend from './Trend'

function Tshow({data}) {
    return (
    <div className='Content'>
      <h1 className='list2'>Trending Songs</h1>
    <div className="Grid">
      {data.map((e,i)=>(<Trend key={i} bradius="10px" Img={e.Imag} lab={e.Lab} text={e.Text}/>))}
    </div>
    </div>
  )
}

export default Tshow
