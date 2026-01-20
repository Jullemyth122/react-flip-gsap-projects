import { gsap } from 'gsap'
import React, { useEffect, useRef } from 'react'

const IntroOpening = () => {

    const ctx = useRef(gsap.context(() => {}))
    const pathRefs = useRef([])
    const imgWrapperRefs = useRef([])
    
    useEffect(() => {
        ctx.current.add("opening",() => {
            const tl = gsap.timeline({defaults:{ duration: 2, ease:"power2.inOut" }})
            
            const start = "M 0 1 V 0.5 Q 0.5 0 1 0.5 V 1 Z";
            const end = "M 0 1 V 0 Q 0.5 0 1 0 V 1 Z";  

            const start2 = "M 0 0 V 0.5 Q 0.5 1 1 0.5 V 0 Z",
            end2 = "M 0 0 V 1 Q 0.5 1 1 1 V 0 Z"

            tl.to(pathRefs.current[0],{ attr: { d: start } })
            tl.to(pathRefs.current[0],{ attr: { d: end } })
            


        })

        ctx.current.opening()
    },[])

    return (
        <div className='opening-component'>
            {[0,1,2,3,4].map((elem,i) => {
                return (
                    <svg id="svg" key={i} className='transition' version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" height="0" width="0">
                        <defs>
                            <clipPath id={`transition${i}`} clipPathUnits={'objectBoundingBox'}>
                                {
                                    i == 0 ?
                                    <path ref={e => pathRefs.current.push(e)} className="path" d="M 0 1 V 1 Q 0.5 1 1 1 V 1 Z"/>
                                    :
                                    // <path d="M 0 0 V 0.5 Q 0.5 1 1 0.5 V 0 Z" fill="#D9D9D9"/>
                                    <path ref={e => pathRefs.current.push(e)} className="path" d="M 0 0 V 0 Q 0.5 0 1 0 V 0 Z"/>
                                }
                            </clipPath>
                        </defs>
                    </svg>
                )
            })}
            <div className="sliding-pump">
                <div className="swiping-pump">
                    {Array.from({ length: 5 }).map((el,i) => {
                        return(
                            <img src={`./aesthetic/japan${i+1}.jpg`} className='imgWrapper' key={i} style={{  clipPath:`url(#transition${i})`,WebkitClipPath:`url(#transition${i})` }} alt="" />
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default IntroOpening