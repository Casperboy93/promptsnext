"use client"
/**
 * AuthForm renders login/register card with animated mode switching using GSAP.
 * Handles basic input state and mock submission feedback.
 */
import { useState, useRef, useEffect } from "react"
import { gsap } from "@/lib/gsap"

type AuthMode = "login" | "register"

export default function AuthForm({ initialMode = "login" }: { initialMode?: AuthMode }) {
    const [mode, setMode] = useState<AuthMode>(initialMode)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    const [loading, setLoading] = useState(false)

    const containerRef = useRef<HTMLDivElement>(null)
    const formRef = useRef<HTMLFormElement>(null)
    const titleRef = useRef<HTMLDivElement>(null)
    const cardRef = useRef<HTMLDivElement>(null)
    const fieldsRef = useRef<HTMLDivElement>(null)

    // Entrance animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(cardRef.current,
                { y: 60, opacity: 0, rotateX: -15 },
                { y: 0, opacity: 1, rotateX: 0, duration: 0.8, ease: "power3.out" }
            )
            gsap.fromTo(titleRef.current,
                { y: -30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, delay: 0.2, ease: "power2.out" }
            )
        }, containerRef)

        return () => ctx.revert()
    }, [])

    // Sleight of hand animation when switching modes
    const [isAnimating, setIsAnimating] = useState(false)

    const switchMode = (newMode: AuthMode) => {
        if (newMode === mode || !cardRef.current || !titleRef.current || isAnimating) return

        setIsAnimating(true)

        // Phase 1: Animate out
        const tl = gsap.timeline()

        // Flip card out - hide content
        tl.to(cardRef.current, {
            rotateY: newMode === "register" ? -90 : 90,
            scale: 0.9,
            opacity: 0,
            duration: 0.25,
            ease: "power2.in",
        })
            .to(titleRef.current, {
                y: -20,
                opacity: 0,
                duration: 0.2,
            }, 0)
            // At this point card is hidden - change the mode
            .call(() => {
                setMode(newMode)
            })
            // Wait a frame for React to render the new content
            .call(() => {
                // Set initial state for new fields (they'll be invisible)
                if (fieldsRef.current) {
                    gsap.set(fieldsRef.current.children, { y: 30, opacity: 0 })
                }
            }, [], "+=0.01")
            // Now flip the card back in from the opposite side
            .set(cardRef.current, {
                rotateY: newMode === "register" ? 90 : -90,
            })
            .to(cardRef.current, {
                rotateY: 0,
                scale: 1,
                opacity: 1,
                duration: 0.35,
                ease: "power2.out",
            })
            .to(titleRef.current, {
                y: 0,
                opacity: 1,
                duration: 0.25,
            }, "-=0.2")
            // Stagger animate the fields smoothly
            .to(fieldsRef.current?.children || [], {
                y: 0,
                opacity: 1,
                stagger: 0.06,
                duration: 0.35,
                ease: "power2.out",
            }, "-=0.15")
            .call(() => {
                setIsAnimating(false)
            })
    }

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // Button animation
        const btn = formRef.current?.querySelector("button[type='submit']")
        if (btn) {
            gsap.to(btn, { scale: 0.95, duration: 0.1 })
        }

        await new Promise(r => setTimeout(r, 800))

        if (btn) {
            gsap.to(btn, { scale: 1, duration: 0.2, ease: "back.out(2)" })
        }

        setLoading(false)
        alert(mode === "login" ? "Login successful!" : "Account created!")
    }

    const resetForm = () => {
        setEmail("")
        setPassword("")
        setName("")
    }

    return (
        <div ref={containerRef} className="auth-container" style={{ perspective: "1200px" }}>
            {/* Decorative elements */}
            <div className="auth-orb auth-orb-1" />
            <div className="auth-orb auth-orb-2" />

            <div
                ref={cardRef}
                className="auth-card glass-strong"
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Mode toggle tabs */}
                <div className="auth-tabs">
                    <button
                        type="button"
                        className={`auth-tab ${mode === "login" ? "active" : ""}`}
                        onClick={() => { resetForm(); switchMode("login") }}
                    >
                        <span className="tab-text">Sign In</span>
                        <span className="tab-indicator" />
                    </button>
                    <button
                        type="button"
                        className={`auth-tab ${mode === "register" ? "active" : ""}`}
                        onClick={() => { resetForm(); switchMode("register") }}
                    >
                        <span className="tab-text">Sign Up</span>
                        <span className="tab-indicator" />
                    </button>
                </div>

                {/* Title */}
                <div ref={titleRef} className="auth-title">
                    {mode === "login" ? "Welcome back" : "Create account"}
                </div>
                <p className="auth-subtitle">
                    {mode === "login"
                        ? "Enter your credentials to continue"
                        : "Start your creative journey today"}
                </p>

                {/* Form */}
                <form ref={formRef} className="auth-form" onSubmit={onSubmit}>
                    <div ref={fieldsRef} className="auth-fields">
                        {mode === "register" && (
                            <label className="auth-field">
                                <span className="field-label">Name</span>
                                <div className="field-input-wrap">
                                    <svg className="field-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Your name"
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                    />
                                </div>
                            </label>
                        )}

                        <label className="auth-field">
                            <span className="field-label">Email</span>
                            <div className="field-input-wrap">
                                <svg className="field-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                                <input
                                    type="email"
                                    required
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                />
                            </div>
                        </label>

                        <label className="auth-field">
                            <span className="field-label">Password</span>
                            <div className="field-input-wrap">
                                <svg className="field-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                />
                            </div>
                        </label>
                    </div>

                    {mode === "login" && (
                        <div className="auth-forgot">
                            <a href="#" className="forgot-link">Forgot password?</a>
                        </div>
                    )}

                    <button type="submit" className="auth-submit btn" disabled={loading}>
                        <span className="btn-content">
                            {loading ? (
                                <span className="btn-loader" />
                            ) : (
                                <>
                                    <span>{mode === "login" ? "Sign In" : "Create Account"}</span>
                                    <svg className="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none">
                                        <path d="M5 12h12M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </>
                            )}
                        </span>
                    </button>
                </form>

                {/* Divider */}
                <div className="auth-divider">
                    <span>or continue with</span>
                </div>

                {/* Social login */}
                <div className="auth-social">
                    <button type="button" className="social-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                    </button>
                    <button type="button" className="social-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                    </button>
                    <button type="button" className="social-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}
