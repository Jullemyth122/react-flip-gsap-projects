import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import SplitType from 'split-type'
import { Flip } from 'gsap/all'
import './flip.scss';

gsap.registerPlugin(Flip)

const Flip1 = () => {

    const cfx = useRef(gsap.context(() => {}))
    const [up,setUp] = useState(false)
    const animState = useRef(null)
    const textState = useRef(null)
    const textState2 = useRef(null)
    const gsapState = useRef(null)
    
    const [isAnimating,setisAnimating] = useState(false);

    useLayoutEffect(() => {
        animState.current = Flip.getState( [textState.current,textState2.current] )
    },[])

    useEffect(() => {
        
        if (up) {
            gsapState.current = Flip.from(animState.current,{
                scale:true,
                absolute:true,
                zIndex:2,
                duration:2,
                ease: "power3.inOut",
                targets:[ textState.current,textState2.current ],
                onStart:() => { setisAnimating(true) },
                onComplete:() => {
                    setisAnimating(false)
                }
            })
        }
    },[up])

    const handleSetUp = () => {
        if ( !isAnimating ) {
            setUp(!up)
        }
    }

    return (
        <div className='flip-1-project'>
            <div className="flip-bias b1" onClick={handleSetUp}>
                { up &&  
                <div data-flip-id="test1" ref={textState}  className="text">
                    <h2> Start </h2>
                </div>
                }
                { !up &&  
                <div data-flip-id="test2" ref={textState2}  className="text">
                    <h2> Start </h2>
                </div>
                }
            </div>

            <div className="flip-bias b2" onClick={handleSetUp}>
                { !up &&  
                <div data-flip-id="test1" ref={textState}  className="text">
                    <h2> Start </h2>
                </div>
                }
                { up &&  
                <div data-flip-id="test2" ref={textState2}  className="text">
                    <h2> Start </h2>
                </div>
                }
            </div>
        </div>
    )
}

export default Flip1