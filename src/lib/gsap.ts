"use client"
/**
 * GSAP gateway: imports gsap and registers public plugins.
 * Exports gsap, ScrollTrigger, and Draggable for app-wide use.
 */
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Draggable } from "gsap/Draggable"

// Register public plugins only (Club plugins are optional and not bundled)
gsap.registerPlugin(ScrollTrigger, Draggable)

export { gsap, ScrollTrigger, Draggable }
