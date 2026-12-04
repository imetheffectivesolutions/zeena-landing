import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Mobile address-bar show/hide should not re-measure every pinned scene
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
