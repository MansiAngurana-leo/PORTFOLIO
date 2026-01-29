import React, { useRef, useEffect } from 'react'
total += amplitude * noise(p);
p = m * p * 1.9;
amplitude *= 0.5;
}
return total;
}


void main(){
vec2 uv = vUv;
vec2 q = uv * vec2(uResolution.x/uResolution.y, 1.0);


// animate uv with time
float t = uTime * 0.15;
vec2 mouse = (uMouse - 0.5) * vec2(uResolution.x/uResolution.y, 1.0);


// base field
float f = fbm(uv * 3.0 + t * 0.7 + mouse * 2.0);
float f2 = fbm(uv * 8.0 - t * 0.4 - mouse * 3.0);


// combine layers
float value = mix(f, f2, 0.5);
value = smoothstep(0.2, 0.75, value);


// color grading
vec3 base = vec3(0.02, 0.06, 0.14);
vec3 accent = vec3(0.2, 0.8, 0.9);
vec3 accent2 = vec3(0.9, 0.3, 0.6);


vec3 color = mix(base, accent, value);
color = mix(color, accent2, pow(value, 2.0) * 0.25);


// subtle grain
float grain = (noise(uv * uResolution.xy * 0.5 + t) - 0.5) * 0.03;
color += grain;


// vignette
float d = distance(uv, vec2(0.5));
color *= smoothstep(0.9, 0.3, d);


gl_FragColor = vec4(color, 1.0);
}
`


export default function Hero({ visible = true }){
const ref = useRef()
const materialRef = useRef()
const { size, viewport } = useThree()


useEffect(()=>{
const onPointerMove = (e)=>{
if(!materialRef.current) return
const x = e.clientX / window.innerWidth
const y = 1.0 - e.clientY / window.innerHeight
materialRef.current.uniforms.uMouse.value.set(x, y)
}
window.addEventListener('pointermove', onPointerMove)
return ()=> window.removeEventListener('pointermove', onPointerMove)
}, [])


useFrame((state)=>{
if(materialRef.current) materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime()
if(materialRef.current) materialRef.current.uniforms.uResolution.value.set(size.width, size.height)
})


// adapt geometry complexity to viewport for perf
const width = Math.max(16, Math.ceil(viewport.width * 8))
const height = Math.max(9, Math.ceil(viewport.height * 8))


return (
<mesh visible={visible} ref={ref} position={[0,0,0]}>
<planeGeometry args={[16, 9, 256, 256]} />
<shaderMaterial
ref={materialRef}
vertexShader={vertex}
fragmentShader={fragment}
uniforms={{
uTime: { value: 0 },
uResolution: { value: new THREE.Vector2(size.width, size.height) },
uMouse: { value: new THREE.Vector2(0.5, 0.5) }
}}
side={THREE.DoubleSide}
depthWrite={false}
transparent={false}
/>
</mesh>
)
}