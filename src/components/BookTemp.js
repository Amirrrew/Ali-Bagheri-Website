import React from 'react'
import { NavLink } from 'react-router-dom'

export default function BookTemp({title ,year ,pub ,img ,lnk}) {
  return (
    <div className='book-temp'>
      <div>
        <img src={img}></img>
      </div>
      <div>
        <div className='h-8 text-xl mt-2'>
          {title}
        </div>
        <div className='flex justify-between mt-24'>
          <div className='text-right mx-2 mt-1'>
            <div>
              سال انتشار : {year}
            </div>
            <div>
              ناشر : {pub}
            </div>
          </div>
          <NavLink to={lnk}>
            <button className='art-btn'>
              <i className='fa fa-arrow-left'></i>
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  )
}
