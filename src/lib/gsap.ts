import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase)

/** The house curve, cubic-bezier(0.16, 1, 0.3, 1): fast off the line, long weighted settle. */
CustomEase.create('studio', 'M0,0 C0.16,1 0.3,1 1,1')

export { gsap, ScrollTrigger, SplitText }
