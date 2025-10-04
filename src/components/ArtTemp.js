import React from 'react'
import { NavLink } from 'react-router-dom'

export default function ArtTemp({id ,title ,year ,lnk}) {
  return (
    <div className='art-temp'>
      <div className='h-16'>
        {title}
      </div>
      <div className='flex justify-between mt-32'>
        <div className='mt-6 mx-2'>
            سال انتشار : {year}
        </div>
        <NavLink to={lnk}>
            <button className='art-btn mt-2' style={{marginLeft: '-3px'}}><i className='fa fa-arrow-left'></i></button>
        </NavLink>
      </div>
    </div>
  )
}
