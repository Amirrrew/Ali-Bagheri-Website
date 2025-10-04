import React, { useState } from 'react'
import ArtTemp from '../components/ArtTemp'

export default function AllArticles() {

    let ArtList = [
        {id:0 ,title: 'تأثیر جلب اعتماد مشتریان توسط سرمایه انسانی بر میزان رضایت' ,year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146825079692174'},
        {id:1 ,title: 'ارزیابی عملکرد مدیریت پروژه فاز ۱۳پارس جنوبی با استاندارد جهانی PMBOK', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146807362444821'},
        {id:2 ,title: 'توسعه بستر و زیرساخت "فاوا" جهت ارائه خدمات الکترونیکی به ذی¬نفعان', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824460425599'},
        {id:3 ,title: 'توسعه بستر و زیرساخت های "فاوا" جهت انجام کار از راه دور', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824494193431'},
        {id:4 ,title: 'مدیریت بازرسی بر مبنای ریسک (RBI)با تکنیک دلفی و مدل AHP', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824525382638'},
        {id:5 ,title: 'توسعه و تکمیل بستر قانونی و فنی مورد نیاز برای خدمات الکترونیکی به ذی¬نفعان', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824588118199'},
        {id:6 ,title: 'مطالعه عوامل موثر بر کیفیت زندگی کاری با تکنیک دلفی و مدل AHP', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824766098025'},
        {id:7 ,title: 'ارزيابي عملکرد مديريت پروژه بر اساس استاندارد PMBOK', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824805770326'},
        {id:8 ,title: 'بررسي عوامل مدیریتی بر کارآمدی کيفيت زندگي کاري کارکنان', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824838287725'},
        {id:9 ,title: 'بررسي عوامل ساختاري بر کارآمدي کيفيت زندگي کاري کارکنان', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824863296859'},
        {id:10 ,title: 'نقش برنامه¬هاي نگهداشت نيروي انساني در سلامت¬کاري کارکنان', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824888396604'},
        {id:11 ,title: 'تأثیر خوش‌برخورد بودن سرمایه انسانی بر میزان رضایت مشتری', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824953886689'},
        {id:12 ,title: 'تأثیر جذاب بودن سرمایه انسانی بر میزان رضایت مشتری', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146824974458002'},
        {id:13 ,title: 'امكان سنجي توسعه ي کار از راه دور در شركت برق منطقه اي مازندران و گلستان با تأكيد بر شناسايي چالش ها و ميزان آمادگي های شركت', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146807262854591'},
        {id:14 ,title: 'بررسی عوامل مؤثر بر کیفیت زندگی کاری (Quality of Work Life , QWL) کارکنان شرکت برق منطقه¬ای مازندران', year: '1394' ,lnk: 'https://irangn.ir/article_view.php?rahgiri=6146825031081117'},
    ]


    let [post ,setpost] = useState(ArtList);

  return (
    <div className='relative' style={{animation: 'Opening 500ms'}}>
        <div className='flex justify-center'>
            <div style={{width: '85%'}} className='flex gap-3 pt-32'>
                <div className='title-decor'></div>
                <div className='text-3xl mt-1'>مقالات</div>
            </div>
        </div>
        <div className='flex justify-center pt-10 relative'>
            <div className='flex justify-start flex-wrap gap-2 align-fixer w-[85%]'>
                {post.map(item => {
                    return <ArtTemp id={item.id} title={item.title} year={item.year} lnk={item.lnk}></ArtTemp>
                })}
            </div>
        </div>
    </div>
  )
}
