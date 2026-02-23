import React from 'react'
import Trend from './Trend'

function Popular({data}) {
    return (
    <div className='Content'>
        <h1 className='list2'>Popular Artists</h1>
    <div className="Grid">
      {data.map((e,i)=>(<Trend key={i} bradius="50%" Img={e.Imag} lab={e.Lab} text={e.Text}/>))}
    </div>
    </div>
  )
}

export default Popular