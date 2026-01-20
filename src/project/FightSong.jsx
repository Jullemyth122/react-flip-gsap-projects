import React, { useEffect, useState, useRef, useLayoutEffect } from 'react'
import './fightsong.scss'
import gsap, { random } from 'gsap'
import SplitType from 'split-type'
import { Flip } from 'gsap/all'

gsap.registerPlugin(Flip)

const FightSong = () => {

    const ctx = useRef(gsap.context(() => {}))
    const tlRef = useRef()

    const animFlipState = useRef()
    const animGetState = useRef()

    const containerRef = useRef()
    const containerRef2 = useRef()

    const animations = ['translateY(100%)', 'translateY(-100%)', 'translateX(100%)','translateX(-100%)']; // Two predefined animations
    const [up,setUp] = useState(false)

    const gridRef = useRef([]);

    const gridSize = 10;

    const boxes = Array.from({ length: gridSize * gridSize }, (_, i) => {
        const row = Math.floor(i / gridSize);
        const col = i % gridSize;
        return { row, col };
    });

    useEffect(() => {
        const textSplit = new SplitType('.original',{ split:'chars', charClass:'p-word', tagName:'span' })
        const dWordSplit = new SplitType('.original .p-word', { split: 'chars', charClass: 'd-word', tagName: 'span' });
    },[])

    useEffect(() => {

        ctx.current.add(() => {

            const tl = gsap.timeline({ defaults: { duration:2, ease:'sin.inOut' }, paused:false }) 
            tl.to('.container-opening',{
                '--opening-dash':'100%',
                ease:"expo.inOut"
            })
            tl.to('.auth-lyr .line',{
                "--line-width":'50px',
                ease:'expo.inOut'
            },1)
            tl.to('.auth-lyr h4',{
                opacity:1,
                filter:'blur(0px)'
            },1)

            const toAllText = document.querySelectorAll('.original .d-word');
            console.log(toAllText)

            toAllText.forEach((letter, index) => {
                const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
                gsap.set(letter,{
                    transform:`${randomAnimation}`,
                    filter:'blur(5px)',
                    opacity:0
                })
                console.log(letter)
                tl.to(letter,{
                    transform:`translateX(0%) translateY(0%)`,
                    filter:'blur(0px)',
                    duration: Math.floor(Math.random() * 3) + 1.5, // Range between 3 to 5 seconds
                    ease:'expo.inOut',
                    opacity:1,
                },2);
            });

            tlRef.current = tl.to('h1.overlaying-text',{
                opacity:0.865,
                duration:5,
                ease:'sin.inOut',
            })

            tl.eventCallback("onComplete", () => {
                const reverseTL = gsap.timeline({ defaults: { duration:2, ease:'sin.inOut' }, paused:false, onComplete:() => {
                    setUp(true)
                } }) 

                reverseTL.to('.container-opening',{
                    '--opening-dash':'0%',
                    ease:"expo.inOut"
                })
                reverseTL.to('h1.overlaying-text',{
                    opacity:0,
                    duration:2,
                    ease:'sin.inOut'
                })

            })

        })

    },[])


    useEffect(() => {
        if (up) {
            if (gridRef.current) {
                const elements = gridRef?.current;
                elements.forEach((elem, i) => {
                    const st = elem?.children;
                    const tl = gsap.timeline({delay: 5});
                    tl.fromTo(st, {
                        filter: 'grayscale(100%)',
                    }, {
                        filter: 'grayscale(0%)',
                        stagger: {
                            amount: 1.5,
                            grid: [gridSize, gridSize],
                            // fro:[]
                            from:'center'
                            // from: [gridSize / 2, gridSize / 2],
                        },
                        ease: "power2.inOut",
                    })
                    .fromTo(st, {
                        // scale: 0.2,
                        scaleX:0.2,
                        // backgroundPosition:'center 10%',
                    }, {
                        // scale: 1,
                        scaleX:1,
                        opacity: 1,
                        // backgroundPosition:'center 10%',
                        stagger: {
                            amount: 1.5,
                            grid: [gridSize,gridSize],
                            from:"edges"
                        },
                        ease: "power2.inOut",
                    },0);
                })

                // animFlipState.current = Flip.getState([])

            }
        }
    }, [up]);

    useLayoutEffect(() => {
        animGetState.current = Flip.getState([
            containerRef.current])
    },[])


    useLayoutEffect(() => {
        if (up) {
            // if (!animGetState.current) return;
            animFlipState.current = Flip.from(animGetState.current,{
                scale:true,
                absolute:true,
                zIndex:5,
                duration:2,
                // simple:true,
                ease: "power1.inOut",
                targets:[
                    containerRef.current,
                    // containerRef2.current,
                ]
            })
        }
    },[up])

    return (
        <div className='main-component'>
            <div className="small-intro-open">
                { up && 
                    <div className="container-opening" 
                        ref={containerRef} data-flip-id="text1"
                    >
                        <div className="overlay-text">
                            <h1 className='original'> FIGHT SONG </h1>

                            <h1 className="overlaying-text">
                                FIGHT SONG
                            </h1>
                        </div>
                        <div className="auth-lyr">
                            <div className="line"></div>
                            <h4> Music By EVE </h4>
                        </div>
                    </div>
                } 
            </div>

            <div className="intro-open">
                { up == false && 
                    <div className="container-opening" 
                    ref={containerRef} data-flip-id="text1"
                    >
                        <div className="overlay-text">
                            <h1 className='original'> FIGHT SONG </h1>

                            <h1 className="overlaying-text">
                                FIGHT SONG
                            </h1>
                        </div>
                        <div className="auth-lyr">
                            <div className="line"></div>
                            <h4> Music By EVE </h4>
                        </div>
                    </div>
                } 
            </div>

            <div className="hamburger">
                <svg width="54" height="34" viewBox="0 0 54 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M15.9697 5.5H0.969727V4.5H15.9697V5.5Z" fill="white"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M34 18H19V17H34V18Z" fill="white"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M53 5H38V4H53V5Z" fill="white"/>
                <path d="M29.5 3.75C29.5 5.82107 27.8211 7.5 25.75 7.5C23.6789 7.5 22 5.82107 22 3.75C22 1.67893 23.6789 0 25.75 0C27.8211 0 29.5 1.67893 29.5 3.75Z" fill="#D9D9D9"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M16 31.5H1V30.5H16V31.5Z" fill="white"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M53.0303 31H38.0303V30H53.0303V31Z" fill="white"/>
                <path d="M29.5303 29.75C29.5303 31.8211 27.8513 33.5 25.7803 33.5C23.7092 33.5 22.0303 31.8211 22.0303 29.75C22.0303 27.6789 23.7092 26 25.7803 26C27.8513 26 29.5303 27.6789 29.5303 29.75Z" fill="#D9D9D9"/>
                <path d="M10.5 16.75C10.5 18.8211 8.82107 20.5 6.75 20.5C4.67893 20.5 3 18.8211 3 16.75C3 14.6789 4.67893 13 6.75 13C8.82107 13 10.5 14.6789 10.5 16.75Z" fill="#D9D9D9"/>
                <path d="M48.5 16.75C48.5 18.8211 46.8211 20.5 44.75 20.5C42.6789 20.5 41 18.8211 41 16.75C41 14.6789 42.6789 13 44.75 13C46.8211 13 48.5 14.6789 48.5 16.75Z" fill="#D9D9D9"/>
                </svg>
            </div>

            <main>
                <div className="grid otogiri" ref={e => gridRef.current.push(e)}>
                    {boxes.map((box, idx) => (
                        <div
                            key={idx}
                            className="box"
                            style={{
                                clipPath: `polygon(
                                ${box.col * (100 / gridSize)}% ${box.row * (100 / gridSize)}%,
                                ${(box.col + 1) * (100 / gridSize)}% ${box.row * (100 / gridSize)}%,
                                ${(box.col + 1) * (100 / gridSize)}% ${(box.row + 1) * (100 / gridSize)}%,
                                ${box.col * (100 / gridSize)}% ${(box.row + 1) * (100 / gridSize)}%
                                )`
                            }}
                        />
                    ))}
                </div>
                <div className="playzone">
                    <div className="line"></div>
                    <div className="lb-dia">
                        <svg className='play' width="23" height="33" viewBox="0 0 23 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M0.538858 0.850958C0.86996 0.678885 1.26933 0.705472 1.5747 0.919917L22.5747 15.6671C22.8413 15.8543 23 16.1597 23 16.4855C23 16.8113 22.8413 17.1166 22.5747 17.3038L1.5747 32.051C1.26933 32.2655 0.86996 32.2921 0.538858 32.12C0.207755 31.9479 0 31.6058 0 31.2327V1.73828C0 1.36514 0.207755 1.02303 0.538858 0.850958ZM2 3.66248V29.3085L20.26 16.4855L2 3.66248Z" fill="#FF0000"/>
                        </svg>
                    </div>
                    <div className="line"></div>
                </div>
            </main>

        </div>
    )
}

export default FightSong