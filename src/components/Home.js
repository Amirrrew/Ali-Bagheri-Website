import React from 'react'
import Welcome from './Welcome'
import Exps from './expriences'
import Articles from './Articles'
import Books from './Books'
import Tuts from './tutorials'

export default function Home() {
  return (
    <div className='pt-20'>
      <div className='section-01'>
        <Welcome></Welcome>
        <div className='flex justify-center'  style={{borderTop: '2px solid var(--color10)'}}>
            <div className='navigator-bar'>
            </div>
        </div>
        <Exps></Exps>
        <Tuts></Tuts>
        <Articles></Articles>
        <Books></Books>
      </div>
    </div>
  )
}
