import { gsap } from 'gsap';

const tl = gsap.timeline();

tl.from(".intro > div", {
    duration: 1.2,
    opacity: 0,
    y: -100,
    ease: "power4.out",
    delay: 1,
    stagger: {
        amount: 0.3
    }
})

tl.from(".hr", {
    duration: 1.2,
    width: 0,
    ease: "power4.out",
    delay: 1,
    stagger: 0.3
}, "-=1.5")

tl.from(".reveal div", {
    duration: 1.2,
    y: 200,
    ease: "power4.out",
    stagger: 0.1
}, "-=2")

tl.from(".nav-item", {
    duration: 1.2,
    opacity: 0,
    y: 100,
    ease: "power4.out",
    stagger: 0.1
}, "-=2")