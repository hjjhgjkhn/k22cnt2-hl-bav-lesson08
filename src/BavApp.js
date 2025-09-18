import React from 'react'
import BavUseState from './components/BavUseState'
import BavListStudent from './components/BavListStudent'
import BavUseEffectDemo from './components/BavUseEffectDemo'
import BavExampleContext from './components/BavExampleContext'

export default function BavApp() {
  return (
    <div className='container border'>
        <h1>React Hook - Demo [Bùi Anh Vương]</h1>
        <hr/>

        {/* <BavUseState />

        <BavListStudent />

        <BavUseEffectDemo /> */}

        <BavExampleContext />
    </div>
  )
}