import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import Draggable from 'gsap/Draggable';
import './flip.scss';

gsap.registerPlugin(Flip, Draggable);

const Flip3 = () => {
  // References for the two containers and the draggable element.
  const b1Ref = useRef(null);
  const b2Ref = useRef(null);
  const draggableRef = useRef(null);
  const flipState = useRef(null);
  const [currentContainer, setCurrentContainer] = useState("b1");
  // A flag to avoid multiple swaps in one drag session.
  const [isSwapping, setIsSwapping] = useState(false);

  // Update Flip state when the component renders or the container changes.
  useLayoutEffect(() => {
    if (draggableRef.current) {
      flipState.current = Flip.getState([draggableRef.current]);
    }
  }, [currentContainer]);

  // Initialize Draggable on the rendered draggable element.
  useEffect(() => {
    if (!draggableRef.current) return;

    const instance = Draggable.create(draggableRef.current, {
      type: "x,y",
      bounds: ".flip-1-project",
      onDrag: function () {
        // Get bounding boxes of both containers.
        const b1Rect = b1Ref.current.getBoundingClientRect();
        const b2Rect = b2Ref.current.getBoundingClientRect();
        const itemRect = draggableRef.current.getBoundingClientRect();
        // Calculate the center point.
        const centerX = itemRect.left + itemRect.width / 2;
        const centerY = itemRect.top + itemRect.height / 2;

        // If the element is currently in b1 but is dragged into b2, swap immediately.
        if (
          currentContainer === "b1" &&
          centerX >= b2Rect.left &&
          centerX <= b2Rect.right &&
          centerY >= b2Rect.top &&
          centerY <= b2Rect.bottom &&
          !isSwapping
        ) {
          setIsSwapping(true);
          setCurrentContainer("b2");
        }
        // If the element is currently in b2 but is dragged into b1, swap immediately.
        else if (
          currentContainer === "b2" &&
          centerX >= b1Rect.left &&
          centerX <= b1Rect.right &&
          centerY >= b1Rect.top &&
          centerY <= b1Rect.bottom &&
          !isSwapping
        ) {
          setIsSwapping(true);
          setCurrentContainer("b1");
        }
      },
      onDragEnd: function () {
        // Once the drag ends, reset any inline transforms so the element
        // stays properly positioned in its new container.
        gsap.set(draggableRef.current, { x: 0, y: 0 });
        // Reset the swapping flag for the next drag.
        setIsSwapping(false);
      }
    })[0];

    return () => {
      instance.kill();
    };
  }, [currentContainer, isSwapping]);

  // When the container changes, animate other layout changes with Flip.
  useLayoutEffect(() => {
    if (draggableRef.current && flipState.current) {
      // This Flip animation will animate the container reordering
      // while leaving the dragged element in place.
      Flip.from(flipState.current, {
        targets: draggableRef.current,
        duration: 1.0,
        ease: "power1.inOut"
      });
    }
  }, [currentContainer]);

  return (
    <div className="flip-1-project">
      <div className="flip-bias b1" ref={b1Ref}>
        {currentContainer === "b1" && (
          <div data-flip-id="test1" ref={draggableRef} className="text">
            <h2>Start</h2>
          </div>
        )}
      </div>
      <div className="flip-bias b2" ref={b2Ref}>
        {currentContainer === "b2" && (
          <div data-flip-id="test1" ref={draggableRef} className="text">
            <h2>Start</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default Flip3;
