import React, { useState } from 'react'
import BookTemp from './BookTemp'

export default function Books() {

  let Bookslist = [
    {id:0 ,title: 'مدیریت پروژه با استاندارد جهانی PMBOK' ,pub: 'آرنا' ,year: '1394' ,img: '../images/Bookcovers/book1.jpg' ,lnk: 'https://irangn.ir/book_view.php?id=1824&title=%D9%85%D8%AF%DB%8C%D8%B1%DB%8C%D8%AA%20%D9%BE%D8%B1%D9%88%DA%98%D9%87%20%D8%A8%D8%A7%20%D8%A7%D8%B3%D8%AA%D8%A7%D9%86%D8%AF%D8%A7%D8%B1%D8%AF%20%D8%AC%D9%87%D8%A7%D9%86%DB%8C%20PMBOK'},
    {id:1 ,title: 'مدیریت بازرسی بر مبنای ریسک (RBI(Risk Base Inespected' ,pub: 'آرنا' ,year: '1394' ,img: '../images/Bookcovers/book2.jpg' ,lnk: 'https://irangn.ir/book_view.php?id=1825&title=%D9%85%D8%AF%DB%8C%D8%B1%DB%8C%D8%AA%20%D8%A8%D8%A7%D8%B2%D8%B1%D8%B3%DB%8C%20%D8%A8%D8%B1%20%D9%85%D8%A8%D9%86%D8%A7%DB%8C%20%D8%B1%DB%8C%D8%B3%DA%A9%20(RBI(Risk%20Base%20Inespected'},
    {id:2 ,title: 'کار از راه دور Teleworking(امکان سنجی،پیاده سازی،چالش ها و راهکارها)' ,pub: 'آرنا' ,year: '1394' ,img: '../images/Bookcovers/book3.jpg' ,lnk: 'https://irangn.ir/book_view.php?id=1826&title=%DA%A9%D8%A7%D8%B1%20%D8%A7%D8%B2%20%D8%B1%D8%A7%D9%87%20%D8%AF%D9%88%D8%B1%20Teleworking(%D8%A7%D9%85%DA%A9%D8%A7%D9%86%20%D8%B3%D9%86%D8%AC%DB%8C%D8%8C%D9%BE%DB%8C%D8%A7%D8%AF%D9%87%20%D8%B3%D8%A7%D8%B2%DB%8C%D8%8C%DA%86%D8%A7%D9%84%D8%B4%20%D9%87%D8%A7%20%D9%88%20%D8%B1%D8%A7%D9%87%DA%A9%D8%A7%D8%B1%D9%87%D8%A7)'},
    {id:3 ,title: 'کیفیت زندگی کاری Quality of Work Life با مدل بومی' ,pub: 'آرنا' ,year: '1394' ,img: '../images/Bookcovers/book4.jpg' ,lnk: 'https://irangn.ir/book_view.php?id=1827&title=%DA%A9%DB%8C%D9%81%DB%8C%D8%AA%20%D8%B2%D9%86%D8%AF%DA%AF%DB%8C%20%DA%A9%D8%A7%D8%B1%DB%8C%20Quality%20of%20Work%20Life%20%D8%A8%D8%A7%20%D9%85%D8%AF%D9%84%20%D8%A8%D9%88%D9%85%DB%8C'},
  ]

  let [post ,setPost] = useState(Bookslist)

  return (
    <div className='flex justify-center pt-32'>
      <div style={{width: '85%'}}>
        <div className='flex gap-3'>
            <div className='title-decor'></div>
            <div className='text-3xl mt-1'>کتاب ها</div>
        </div>
        <div className='flex justify-center gap-2 mt-10 flex-wrap'>
          {post.map(item => {
            return <BookTemp title={item.title} img={item.img} year={item.year} pub={item.pub} lnk={item.lnk}></BookTemp>
          })}
        </div>
      </div>
    </div>
  )
} 
