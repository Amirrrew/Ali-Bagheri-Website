import React, { useState } from 'react'


export default function Exps() {



    let expList1 = [
        {id: 1, title: 'کارشناسی ارشد مدیریت مالی'},
        {id: 2, title: 'دانش آموخته ی دکترای مدیریت دولتی گرایش منابع انسانی'},
        {id: 3, title: 'دانش آموخته ی دکترای مدیریت دولتی گرایش تصمیم گیری و خط مشی گذاری عمومی'},
        {id: 4, title: 'مدرس دانشگاه فرهنگیان ساری'},
        {id: 5, title: 'مدرس دانشگاه آزاد اسلامی قائمشهر'},
        {id: 6, title: 'محقق و پژوهشگر کامپیوتر و مدیریت'},
        {id: 7, title: 'مؤلف کتاب های علمی در سطح کارشناسی ارشد'},
        {id: 8, title: 'دارای بیش از ۲۰ مقاله علمی بین المللی مدیریت'},
        {id: 9, title: 'داور کنفرانس های علمی بین المللی مدیریت'},
    ]
    
    let expList2 = [
        {id: 13, title: 'مشاور مدیریت و برنامه ریزی'},
        {id: 14, title: 'مشاور کامپیوتر و هوشمند سازی'},
        {id: 15, title: 'مشاور مالی و بودجه'},
        {id: 16, title: 'مشاور انتخابات در ایران'},
        {id: 17, title: 'عضو انجمن علوم مدیریت ایران'},
        {id: 18, title: 'عضو انجمن مدیریت فناوری و نوآوری ایران'},
        {id: 19, title: 'عضو انجمن علمی مدیریت ورزشی ایران'},
        {id: 20, title: 'عضو انجمن پژوهشگران ایران'},
        {id: 21, title: '+ ده ها مورد دیگر'},
    ]

    let ExpTemp = ({title}) => {
        return (
            <li>
                {title}
            </li>
        )
    }

    let [post1 ,setPost1] = useState(expList1);
    let [post2 ,setPost2] = useState(expList2);


  return (
    <div className=''>
        <div className='flex justify-center mt-20'>
            <div style={{width: '85%'}}>
                <div className='flex gap-3'>
                    <div className='title-decor'></div>
                    <div className='text-3xl mt-1'>تجربیات و تخصصات</div>
                </div>

                <div className='flex gap-20 mt-5 flex-wrap'>
                    <ul className='exp-list'>
                        {post1.map(item => {
                            return <ExpTemp title={item.title}></ExpTemp>
                        })}
                    </ul>
                    <ul className='exp-list'>
                        {post2.map(item => {
                            return <ExpTemp title={item.title}></ExpTemp>
                        })}
                    </ul>
                </div>
            </div>
        </div>
    </div>
  )
}
