import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Canvas } from '@react-three/fiber'
import './App.css'
import SolarSystem from './components/SolarSystem'

function App() {
  return (
    <SolarSystem/>
  )
}

export default App
