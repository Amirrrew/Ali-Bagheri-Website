import React, { useState } from 'react'
import ArtTemp from './ArtTemp'
import { NavLink } from 'react-router-dom'

export default function Articles() {

  let artList = [
    {id:0 ,title: 'تأثیر جلب اعتماد مشتریان توسط سرمایه انسانی بر میزان رضایت' ,year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146825079692174'},
    {id:1 ,title: 'ارزیابی عملکرد مدیریت پروژه فاز ۱۳پارس جنوبی با استاندارد جهانی PMBOK', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146807362444821'},
    {id:2 ,title: 'توسعه بستر و زیرساخت "فاوا" جهت ارائه خدمات الکترونیکی به ذی¬نفعان', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824460425599'},
    {id:3 ,title: 'توسعه بستر و زیرساخت های "فاوا" جهت انجام کار از راه دور', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824494193431'},
    {id:4 ,title: 'مدیریت بازرسی بر مبنای ریسک (RBI)با تکنیک دلفی و مدل AHP', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824525382638'},
  ]

  let [post ,setPost] = useState(artList)

  let Scrollfix = () => {
    document.documentElement.scrollTop = 0;
}


  return (
    <div className='flex justify-center'>
      <div style={{width: '85%'}}>
        <div className='flex justify-between'>
            <div className='flex gap-3'>
                <div className='title-decor'></div>
                <div className='text-3xl mt-1'>مقالات</div>
            </div>
            <NavLink to='/Articles' onClick={Scrollfix}>
              <button className='seemore-btn mt-1'>
                  مشاهده همه
              </button>
            </NavLink>
        </div>
        <div style={{position: 'relative', animation: 'Opening 1s'}} className='flex justify-center gap-2 mt-10 flex-wrap'>
          {post.map(item => {
            return <ArtTemp title={item.title} year={item.year} lnk={item.lnk}></ArtTemp>
          })}
        </div>
      </div>
    </div>
  )
}
