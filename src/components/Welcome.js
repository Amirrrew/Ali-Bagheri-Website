import React from 'react'

export default function Welcome() {
  return (
    <div className='welcome-box flex justify-center mt-10 gap-26'>
      <div className='welcome2 hidden m-3'>
        <div id='welcome' className='welcome-title' style={{fontSize: '30px'}}>
            دکتر سید علی باقری
        </div>
        <div className='mt-2'>
          مشاور مدیریت و انتخابات
        </div>
      </div>
      <div>
        <img src='../images/drimg.png' className='welcome-img'></img>
      </div>
      <div className='welcome1'>
        <div id='welcome' className='welcome-title mt-16'>
            دکتر سید علی باقری
        </div>
        <div className='mt-2'>
          مشاور مدیریت و انتخابات
        </div>
        <div className='flex justify-center'>
          <i style={{position: 'relative' ,animation: 'Scrolldown 2s' ,animationIterationCount: 'infinite'}} className='fa fa-angle-down fa-2x mt-10'></i>
        </div>
      </div>
    </div>
  )
}
