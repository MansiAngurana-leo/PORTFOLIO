import React, { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import Hero from './Hero'


export default function CanvasScene(){
const [section, setSection] = useState(0)
useEffect(()=>{
const onScroll = ()=>{
const idx = Math.min(3, Math.floor((window.scrollY + window.innerHeight/2)/window.innerHeight))
setSection(idx)
}
window.addEventListener('scroll', onScroll)
return ()=> window.removeEventListener('scroll', onScroll)
}, [])


return (
<Canvas camera={{ position: [0,0,6], fov: 50 }} style={{ position:'fixed', inset:0, zIndex:0 }}>
<ambientLight intensity={0.6} />
<directionalLight position={[10,10,5]} intensity={0.4} />
<Suspense fallback={null}>
<Hero visible={section===0} />
</Suspense>
<EffectComposer>
<Bloom luminanceThreshold={0.6} intensity={0.8} />
</EffectComposer>
</Canvas>
)
}