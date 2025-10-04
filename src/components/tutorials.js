import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom';

export default function Tuts() {


  let courses = [
    {id: 0 ,title: 'فن بیان' ,icon: 'fa fa-podcast fa-2x' ,discription: 'جهت بهبود و ارتقای توانایی های خود در زمینه انجام در خواست ها و بیان موضوعات مختلف میتوانید از این دوره استفاده کنید.' ,levels: 'مقدماتی - متوسطه - پیشرفته'},
    {id: 1 ,title: 'فنون سخنوری' ,icon: 'fa fa-microphone fa-2x' ,discription: 'برای ارتقای توانایی های خود در مبجث سخنوری برای انجام امور مرتبط و انجام سخنرانی ها این دوره مناسب شماست.' ,levels: 'مقدماتی - متوسطه - پیشرفته'},
    {id: 2 ,title: 'قوانین جامع شوراها' ,icon: 'fa fa-file fa-2x' ,discription: 'کتاب قوانین جامع شوراها، جهت آشنایی با اصول و محیط شورا برای کاندیدا ها و نمایندگان.' ,levels: ''},
  ]

  let [post ,setPost] = useState(courses);

  let Scrollfix = () => {
    document.documentElement.scrollTop = 0;
}

  let Coursebox = ({id ,title ,icon ,discription ,levels}) => {
    return (
      <div className='Course-box'>
        <div className='flex justify-center'>
          <button className='course-iconbox'>
            <i className={icon}></i>
          </button>
        </div>

        <div className='mt-[-50px]' id='course-text'>
          <div className='text-center flex justify-center gap-2 text-2xl text-black'>
          <div className='text-decor1 mt-2'></div> {title} 
        </div>

          <div className='text-center mt-3 px-5 text text-gray-400'>
            {discription}
          </div>

          <div style={{position: 'fixed' ,bottom: '10px'}} className='w-[100%] px-2'>
            <div className='mb-3 mx-1 text-gray-500'>
              <div className='flex justify-center gap-2'>
                <div className='bg-gray-300 p-1 px-3 rounded text-gray-600'>
                  مقدماتی
                </div>
                <div className='bg-gray-300 p-1 px-3 rounded text-gray-600'>
                  متوسطه
                </div>
                <div className='bg-gray-300 p-1 px-3 rounded text-gray-600'>
                  پیشرفته
                </div>
              </div>
            </div>
            <button className='Course-btn'>خرید<i className='fa fa-angle-left px-2'></i></button>
          </div>
        </div>
      </div>
    )
  }



  return (
    <div className='home-course mt-40'>
      <div className='flex justify-center'>
        <div className='w-[85%]'>
          <div className='flex gap-3'>
            <div className='title-decor'></div>
            <div className='text-3xl mt-1'>دوره ها</div>
          </div>

          <div>
            <div className='mt-7 text-justify text-xl'>
              جهت ارتقای توانایی های خود در زمینه هایی مانند <b>فن بیان ،فنون سخنوری و ...</b> میتوانید دوره های زیر را امتحان کنید.
            </div>
          </div>

          <div id='course-box' className='flex justify-start mt-28 gap-2'>
            {post.map(item => {
              return <Coursebox id={item.id} title={item.title} icon={item.icon} discription={item.discription} lnk={item.lnk} levels={item.levels}></Coursebox>
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
