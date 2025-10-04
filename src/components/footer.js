import React from 'react'

export default function Footer() {

  let Scrollfix = () => {
    document.documentElement.scrollTop = 0;
  }


  return (
    <div className='footer flex-wrap'>
      <div className='flex justify-between'>
        <div className='flex'>
          <div className='logo-footer'>
            دکتر سید علی باقری
          </div>
          <div id='copy-right1' style={{color: ' var(--color2)'}} className='mt-14 mx-5'>
          تمامی حقوق مادی و معنوی این پایگاه متعلق به سید علی باقری است. استفاده از مطالب با ذکر منبع مانعی ندارد 
          </div>
        </div>
        <button onClick={Scrollfix} className='Scrolltop-btn'>
          <i className='fa fa-arrow-up'></i>
        </button>
      </div>
      <div id='copy-right2' style={{color: ' var(--color2)'}} className='mt-5 mx-5 hidden pb-10'>
        تمامی حقوق مادی و معنوی این پایگاه متعلق به سید علی باقری است. استفاده از مطالب با ذکر منبع مانعی ندارد 
      </div> 
    </div>
  )
}
