import { useTexture } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import gsap from 'gsap'
import React from 'react'
import { useRef } from 'react'
import { useEffect } from 'react'
import * as THREE from 'three'
// import { pla } from 'three-stdlib'

// extend({ planeBufferGeometry });

const ShadersImage = ({...props}) => {

    const planeRef = useRef(null); 
    const clock = useRef(new THREE.Clock())
    useFrame((state, delta) => { 
        const time = clock.current.getDelta();// get the elapsed time 
        planeRef.current.material.uniforms.u_time.value += time ; 
        planeRef.current.material.uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight); 
    }); 

    useEffect(() => { 
        function onMouseMove(event) { 
            const { clientX, clientY } = event; 
            const x = (clientX / window.innerWidth) * 2 - 1; 
            const y = -(clientY / window.innerHeight) * 2 + 1; 
            planeRef.current.material.uniforms.u_mouse.value.set(x, y); 
        } 
        window.addEventListener("mousemove", onMouseMove); 
        return () => window.removeEventListener("mousemove", onMouseMove); 
    }, []); 


    const texture = useTexture('./anime/doroka4.jpg')

    return (
        <>
            <mesh ref={planeRef} {...props} position={[0,0,4]}> 
            <planeGeometry args={[2,2,2,2]}/> 
            <shaderMaterial 
                toneMapped={true}
                vertexColors={false}
                transparent={true} // Enable transparency
                depthWrite={false} // Disable depth write to avoid z-fighting artifacts
                uniforms={{ 
                    u_tex0: { value: texture }, 
                    u_time: { value: 1.0 }, 
                    u_resolution: { value: new THREE.Vector2() }, 
                    u_mouse: { value: new THREE.Vector2() }, }
                } 
                vertexShader={`

                    varying vec2 vUv; 
                    void main() { 
                        vUv = uv; 
                        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); 
                    } 
                    
                    `
                } 
                fragmentShader={` 

                    uniform sampler2D u_tex0; 
                    uniform float u_time; 
                    uniform vec2 u_resolution; 
                    varying vec2 vUv; 
                    #define PI 3.14159265358979323846 
                    
                    float wavePattern(float x, float frequency, float speed, float time) { 
                        return sin((x * frequency - time * speed) * 2.0 * PI); 
                    } 

                    void main() { 
                        vec2 st = vUv;
                        
                        vec2 spacex = vec2(0.0, 0.9);
                        vec2 spacey = vec2(0.0, 0.1);

                        vec3 color_sample = vec3(0.1,0.5,0.1);
                        
                        gl_FragColor = vec4(color_sample, 1.0);
                    } 

                `}            
            /> 
            </mesh> 
        </>
    )
}

const Doroka = () => {

    const ctx = useRef(gsap.context(() => {}))

    useEffect(() => {

    },[])

    return (
        <div className='main'>
            <div className="container">
                <div className="img-mid">
                    <Canvas className='img-shader' shadows gl={{ antialias:true }} camera={[0,0,0]}>
                        <ShadersImage/>
                    </Canvas>
                    <img src="./anime/doroka4.jpg" alt="" />
                </div>
            </div>
        </div>
    )
}

export default Doroka