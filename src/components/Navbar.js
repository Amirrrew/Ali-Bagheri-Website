import React from 'react'
import { Link ,NavLink } from 'react-router-dom'


let NavOption = ({name}) => {
    return (
        <li onClick={Scrollfix}>
            {name}
        </li>
    )
}

let NavOption2 = ({name}) => {
    return (
        <li onClick={CloseDrp}>
            {name}
        </li>
    )
}

    let Scrollfix = () => {
        document.documentElement.scrollTop = 0;
    }


let Drp = () => {
    return (
        <ul id='drp' className='drp'>
            <NavLink to='/' onClick={Scrollfix}><NavOption2 name={'خانه'}></NavOption2></NavLink>
            <NavLink to='/Exps' onClick={Scrollfix}><NavOption2 name={'تجربیات'}></NavOption2></NavLink>
            <NavLink to='/Articles' onClick={Scrollfix}><NavOption2 name={'مقالات'}></NavOption2></NavLink>
            <NavLink to='/Books'><NavOption2 name={'کتاب ها'} onClick={Scrollfix}></NavOption2></NavLink>
            <NavLink to='/Courses'><NavOption2 name={'دوره ها'} onClick={Scrollfix}></NavOption2></NavLink>
        </ul>
    )
}


let OpenDrp = () => {
    document.getElementById('drp').style.display = 'block'
    document.getElementById('drp').style.animation = 'drpOpen 500ms'
    document.getElementById('logo').style.display = 'none'
    document.getElementById('navbar').style.display = 'block'
    document.getElementById('navbar').style.height = '100%'
    document.body.style.overflowY = 'hidden'
    document.getElementById('close-drp').style.display = 'block'
    document.getElementById('drp-btn').style.display = 'none'
}

let CloseDrp = () => {
    document.getElementById('drp').style.display = 'none'
    document.getElementById('drp').style.animation = 'none'
    document.getElementById('logo').style.display = 'block'
    document.getElementById('navbar').style.display = 'flex'
    document.getElementById('navbar').style.height = '100px'
    document.body.style.overflowY = 'scroll'
    document.getElementById('close-drp').style.display = 'none'
    document.getElementById('drp-btn').style.display = 'block'
}


export default function Navbar() {
    window.onscroll = function() {scrollFunction()};

    function scrollFunction() {
       if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        document.getElementById('navbar').style.borderBottom = '2px solid var(--color7)'
        document.getElementById('innernav').style.justifyContent= 'space-between'
        document.getElementById('nav-keys').style.animation = 'move1 1s'
        document.getElementById('logo').style.display = 'block'
        document.getElementById('logo').style.animation = 'appear1 500ms'
       }
       else {
        document.getElementById('navbar').style.borderBottom = '2px solid var(--color8)'
        document.getElementById('innernav').style.justifyContent= 'center'
        document.getElementById('nav-keys').style.animation = 'move2 1s'
        document.getElementById('logo').style.display = 'none'
        document.getElementById('logo').style.animation = 'block'
       }
    }

  return (
    <div id='navbar' className='navbar'>
        <div id='innernav' style={{width: '90%' ,justifyContent: 'center' ,transition: '200ms'}} className='flex'>
            <div>
                <NavLink to='/'>
                    <div onClick={Scrollfix} id='logo' className='logo-title'>
                        دکتر سید علی باقری
                    </div>
                </NavLink>
            </div>
            <div className='flex'>
                <ul className='navigation' id='nav-keys'>
                    <NavLink to='/'><NavOption name={'خانه'}></NavOption></NavLink>
                    <NavLink to='/Exps'><NavOption name={'تجربیات'}></NavOption></NavLink>
                    <NavLink to='/Articles'><NavOption name={'مقالات'}></NavOption></NavLink>
                    <NavLink to='/Books'><NavOption name={'کتاب ها'}></NavOption></NavLink>
                    <NavLink to='/Courses'><NavOption name={'دوره ها'} onClick={Scrollfix}></NavOption></NavLink>
                </ul>
            </div>
        </div>
        <button onClick={OpenDrp} className='drp-btn' id='drp-btn'>
            <i className='fa fa-navicon'></i>
        </button>
        <button onClick={CloseDrp} className='drp-btn' id='close-drp' style={{display: 'none'}}>
            <i className='fa fa-close'></i>
        </button>
        <Drp></Drp>
    </div>
  )
}
