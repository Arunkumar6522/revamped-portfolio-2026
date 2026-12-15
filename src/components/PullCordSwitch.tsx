"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useTheme } from "next-themes";

interface RopePoint {
    x: number;
    y: number;
    oldX: number;
    oldY: number;
}

export function PullCordSwitch() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [ropePath, setRopePath] = useState("");
    const [handlePos, setHandlePos] = useState({ x: 0, y: 0, angle: 0 });
    const [themeTriggered, setThemeTriggered] = useState(false);
    
    const svgRef = useRef<SVGSVGElement>(null);
    const pointsRef = useRef<RopePoint[]>([]);
    const animationRef = useRef<number | null>(null);
    const draggedPointRef = useRef<number>(-1);
    // Tracks whether the pointer moved during the press, so a drag release
    // isn't also treated as a click (which would toggle the theme twice).
    const pressStartRef = useRef({ x: 0, y: 0 });
    const movedRef = useRef(false);
    
    // Rope settings
    const NUM_POINTS = 40; // More points = smoother curves
    const ROPE_LENGTH = 200;
    const SEGMENT_LENGTH = ROPE_LENGTH / (NUM_POINTS - 1);
    const GRAVITY = 0.25;
    const DAMPING = 0.99;
    const CONSTRAINT_ITERATIONS = 20; // More iterations = stiffer rope
    const PULL_THRESHOLD = 50;
    
    useEffect(() => setMounted(true), []);
    
    const prefersReducedMotion = typeof window !== "undefined" 
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches 
        : false;
    
    // Initialize rope
    useEffect(() => {
        if (!mounted) return;
        
        const points: RopePoint[] = [];
        for (let i = 0; i < NUM_POINTS; i++) {
            const y = i * SEGMENT_LENGTH;
            points.push({
                x: 0,
                y: y,
                oldX: 0,
                oldY: y
            });
        }
        pointsRef.current = points;
        
        // Initial gentle sway
        if (!prefersReducedMotion) {
            setTimeout(() => {
                const pts = pointsRef.current;
                for (let i = 1; i < pts.length; i++) {
                    const factor = i / pts.length;
                    pts[i].oldX -= (Math.random() - 0.5) * 8 * factor;
                }
            }, 100);
        }
    }, [mounted, prefersReducedMotion]);
    
    // Physics simulation with Verlet integration
    const simulate = useCallback(() => {
        const points = pointsRef.current;
        if (points.length === 0) {
            animationRef.current = requestAnimationFrame(simulate);
            return;
        }
        
        // Verlet integration - update positions
        for (let i = 1; i < points.length; i++) {
            const p = points[i];
            
            // Skip dragged point
            if (isDragging && i === draggedPointRef.current) continue;
            
            const vx = (p.x - p.oldX) * DAMPING;
            const vy = (p.y - p.oldY) * DAMPING;
            
            p.oldX = p.x;
            p.oldY = p.y;
            
            p.x += vx;
            p.y += vy + GRAVITY;
        }
        
        // Constraint solving - keep rope segments connected
        for (let iter = 0; iter < CONSTRAINT_ITERATIONS; iter++) {
            // First point always fixed at mount
            points[0].x = 0;
            points[0].y = 0;
            
            // Distance constraints
            for (let i = 0; i < points.length - 1; i++) {
                const p1 = points[i];
                const p2 = points[i + 1];
                
                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const currentDist = Math.sqrt(dx * dx + dy * dy);
                
                if (currentDist === 0) continue;
                
                const diff = (currentDist - SEGMENT_LENGTH) / currentDist;
                const offsetX = dx * diff * 0.5;
                const offsetY = dy * diff * 0.5;
                
                // First point is pinned
                if (i === 0) {
                    // Only move p2
                    if (!(isDragging && draggedPointRef.current === i + 1)) {
                        p2.x -= offsetX * 2;
                        p2.y -= offsetY * 2;
                    }
                } else if (isDragging && draggedPointRef.current === i + 1) {
                    // Dragged point - only move p1
                    p1.x += offsetX * 2;
                    p1.y += offsetY * 2;
                } else if (isDragging && draggedPointRef.current === i) {
                    // Dragged point - only move p2
                    p2.x -= offsetX * 2;
                    p2.y -= offsetY * 2;
                } else {
                    // Normal case - move both
                    p1.x += offsetX;
                    p1.y += offsetY;
                    p2.x -= offsetX;
                    p2.y -= offsetY;
                }
            }
        }
        
        // Generate smooth curved path
        setRopePath(generateCurvedPath(points));
        
        // Handle position (last point)
        // Handle sits exactly on the last rope point and rotates with the
        // rope's end tangent so rope and handle stay visually connected.
        const lastPt = points[points.length - 1];
        const refPt = points[Math.max(0, points.length - 4)];
        const angle = (Math.atan2(-(lastPt.x - refPt.x), lastPt.y - refPt.y) * 180) / Math.PI;
        setHandlePos({ x: lastPt.x, y: lastPt.y, angle });
        
        animationRef.current = requestAnimationFrame(simulate);
    }, [isDragging]);
    
    // Generate smooth bezier curve through points
    const generateCurvedPath = (points: RopePoint[]): string => {
        if (points.length < 2) return "";
        
        // Start path
        let path = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
        
        // Use Catmull-Rom spline converted to Bezier
        for (let i = 0; i < points.length - 1; i++) {
            const p0 = points[Math.max(0, i - 1)];
            const p1 = points[i];
            const p2 = points[i + 1];
            const p3 = points[Math.min(points.length - 1, i + 2)];
            
            // Catmull-Rom to Cubic Bezier conversion
            const tension = 1/6;
            
            const cp1x = p1.x + (p2.x - p0.x) * tension;
            const cp1y = p1.y + (p2.y - p0.y) * tension;
            const cp2x = p2.x - (p3.x - p1.x) * tension;
            const cp2y = p2.y - (p3.y - p1.y) * tension;
            
            path += ` C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
        }
        
        return path;
    };
    
    // Start simulation
    useEffect(() => {
        if (!mounted) return;
        animationRef.current = requestAnimationFrame(simulate);
        return () => {
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
        };
    }, [mounted, simulate]);
    
    // Theme toggle
    const toggleTheme = useCallback(() => {
        const newTheme = theme === "dark" ? "light" : "dark";
        if (document.startViewTransition && !prefersReducedMotion) {
            document.startViewTransition(() => setTheme(newTheme));
        } else {
            setTheme(newTheme);
        }
    }, [theme, setTheme, prefersReducedMotion]);
    
    // Convert screen coords to SVG coords
    const screenToSVG = useCallback((clientX: number, clientY: number) => {
        if (!svgRef.current) return { x: 0, y: 0 };
        const svg = svgRef.current;
        const pt = svg.createSVGPoint();
        pt.x = clientX;
        pt.y = clientY;
        const svgPt = pt.matrixTransform(svg.getScreenCTM()?.inverse());
        return { x: svgPt.x, y: svgPt.y };
    }, []);
    
    // Find closest point to click
    const findClosestPoint = useCallback((x: number, y: number): number => {
        const points = pointsRef.current;
        let closestIdx = points.length - 1;
        let closestDist = Infinity;
        
        for (let i = 1; i < points.length; i++) {
            const dx = points[i].x - x;
            const dy = points[i].y - y;
            const dist = dx * dx + dy * dy;
            if (dist < closestDist) {
                closestDist = dist;
                closestIdx = i;
            }
        }
        return closestIdx;
    }, []);
    
    // Check if threshold reached
    const checkThreshold = useCallback((): boolean => {
        const points = pointsRef.current;
        if (points.length === 0) return false;
        
        const last = points[points.length - 1];
        const restY = ROPE_LENGTH;
        
        // Check horizontal displacement or vertical pull
        const horizontalPull = Math.abs(last.x);
        const verticalPull = last.y - restY;
        
        return horizontalPull > PULL_THRESHOLD || verticalPull > PULL_THRESHOLD;
    }, []);
    
    // Drag handlers
    const handleDragStart = useCallback((clientX: number, clientY: number) => {
        const pos = screenToSVG(clientX, clientY);
        const idx = findClosestPoint(pos.x, pos.y);
        pressStartRef.current = { x: clientX, y: clientY };
        movedRef.current = false;
        
        draggedPointRef.current = idx;
        setIsDragging(true);
        setThemeTriggered(false);
        
        // Set the dragged point position
        const points = pointsRef.current;
        points[idx].x = pos.x;
        points[idx].y = Math.max(10, pos.y);
        points[idx].oldX = pos.x;
        points[idx].oldY = pos.y;
    }, [screenToSVG, findClosestPoint]);
    
    const handleDragMove = useCallback((clientX: number, clientY: number) => {
        if (!isDragging || draggedPointRef.current < 0) return;
        
        const mdx = clientX - pressStartRef.current.x;
        const mdy = clientY - pressStartRef.current.y;
        if (mdx * mdx + mdy * mdy > 25) movedRef.current = true;
        
        const pos = screenToSVG(clientX, clientY);
        const idx = draggedPointRef.current;
        const points = pointsRef.current;
        
        // Move the dragged point
        points[idx].x = pos.x;
        points[idx].y = Math.max(10, pos.y);
        
        // Check threshold for theme change
        if (!themeTriggered && checkThreshold()) {
            toggleTheme();
            setThemeTriggered(true);
        }
    }, [isDragging, screenToSVG, themeTriggered, checkThreshold, toggleTheme]);
    
    const handleDragEnd = useCallback(() => {
        if (!isDragging) return;
        
        // Apply release momentum
        const idx = draggedPointRef.current;
        if (idx > 0) {
            const points = pointsRef.current;
            const p = points[idx];
            // oldX/oldY already trails behind, creating natural momentum
        }
        
        draggedPointRef.current = -1;
        setIsDragging(false);
    }, [isDragging]);
    
    // Mouse events
    const onMouseDown = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        handleDragStart(e.clientX, e.clientY);
    }, [handleDragStart]);
    
    useEffect(() => {
        if (!isDragging) return;
        
        const onMove = (e: MouseEvent) => {
            e.preventDefault();
            handleDragMove(e.clientX, e.clientY);
        };
        const onUp = () => handleDragEnd();
        
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
        return () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
        };
    }, [isDragging, handleDragMove, handleDragEnd]);
    
    // Touch events
    const onTouchStart = useCallback((e: React.TouchEvent) => {
        const touch = e.touches[0];
        handleDragStart(touch.clientX, touch.clientY);
    }, [handleDragStart]);
    
    const onTouchMove = useCallback((e: React.TouchEvent) => {
        if (!isDragging) return;
        e.preventDefault();
        const touch = e.touches[0];
        handleDragMove(touch.clientX, touch.clientY);
    }, [isDragging, handleDragMove]);
    
    // Click toggle
    const onClick = useCallback(() => {
        if (isDragging) return;
        // Ignore the click that follows a drag release
        if (movedRef.current) {
            movedRef.current = false;
            return;
        }
        
        // Apply swing impulse
        const points = pointsRef.current;
        const dir = Math.random() > 0.5 ? 1 : -1;
        for (let i = 1; i < points.length; i++) {
            const factor = Math.pow(i / points.length, 1.5);
            points[i].oldX = points[i].x - dir * 25 * factor;
        }
        
        toggleTheme();
    }, [isDragging, toggleTheme]);
    
    // Keyboard
    const onKeyDown = useCallback((e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick();
        }
    }, [onClick]);
    
    if (!mounted) return null;
    
    const isDark = theme === "dark";
    
    return (
        <>
            <style jsx>{`
                .pull-cord-container {
                    position: fixed;
                    top: 0;
                    right: 25px;
                    z-index: 1000;
                    width: 220px;
                    height: 300px;
                    pointer-events: none;
                    overflow: visible;
                }
                
                @media (max-width: 991px) {
                    .pull-cord-container {
                        right: 15px;
                        width: 180px;
                    }
                }
                
                @media (max-width: 575px) {
                    .pull-cord-container {
                        right: 8px;
                        width: 140px;
                    }
                }
                
                .cord-svg {
                    width: 100%;
                    height: 100%;
                    overflow: visible;
                    pointer-events: auto;
                    cursor: grab;
                    touch-action: none;
                }
                
                .cord-svg:active {
                    cursor: grabbing;
                }
                
                /* The theme's global "svg path { transition: all 0.3s }" rule
                   would animate the rope's d attribute, so the drawn rope lags
                   0.3s behind the physics while the handle (moved via the
                   transform attribute) doesn't. That lag is what made the
                   rope and handle look disconnected. Rope and handle must
                   render from the same frame, so disable transitions here. */
                .cord-svg path,
                .cord-svg g,
                .cord-svg rect,
                .cord-svg ellipse,
                .cord-svg circle {
                    transition: none !important;
                }
                
                .cord-svg:focus {
                    outline: none;
                }
                
                .cord-svg:focus-visible .wood {
                    filter: drop-shadow(0 0 8px rgba(139,92,246,0.6));
                }
                
                .mount {
                    fill: ${isDark ? "#151515" : "#2a2a2a"};
                }
                
                .rope-shadow {
                    fill: none;
                    stroke: rgba(0,0,0,0.12);
                    stroke-width: 5;
                    stroke-linecap: round;
                    stroke-linejoin: round;
                }
                
                .rope {
                    fill: none;
                    stroke: ${isDark ? "#a8a090" : "#c8c0b0"};
                    stroke-width: 3;
                    stroke-linecap: round;
                    stroke-linejoin: round;
                }
                
                .rope-highlight {
                    fill: none;
                    stroke: rgba(255,255,255,0.2);
                    stroke-width: 1.5;
                    stroke-linecap: round;
                    stroke-linejoin: round;
                }
                
                .cap {
                    fill: ${isDark ? "#908878" : "#a89888"};
                }
                
                .cap-ring {
                    fill: ${isDark ? "#605848" : "#786858"};
                }
                
                .wood {
                    fill: url(#woodGrad);
                    filter: drop-shadow(2px 4px 8px rgba(0,0,0,0.35));
                }
                
                .wood-overlay {
                    fill: url(#woodOverlay);
                }
                
                .grain {
                    stroke: rgba(40,25,10,0.1);
                    stroke-width: 0.4;
                    fill: none;
                }
                
                .shine {
                    fill: rgba(255,255,255,0.12);
                }
            `}</style>
            
            <div className="pull-cord-container">
                <svg
                    ref={svgRef}
                    className="cord-svg"
                    viewBox="-110 -10 220 310"
                    preserveAspectRatio="xMidYMin meet"
                    onMouseDown={onMouseDown}
                    onClick={onClick}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={handleDragEnd}
                    onKeyDown={onKeyDown}
                    tabIndex={0}
                    role="switch"
                    aria-checked={isDark}
                    aria-label={`Theme: ${isDark ? "dark" : "light"}. Drag or click to switch.`}
                >
                    <defs>
                        <radialGradient id="woodGrad" cx="30%" cy="25%" r="70%">
                            <stop offset="0%" stopColor={isDark ? "#a07848" : "#b88858"} />
                            <stop offset="50%" stopColor={isDark ? "#785838" : "#906848"} />
                            <stop offset="100%" stopColor={isDark ? "#503825" : "#684830"} />
                        </radialGradient>
                        <linearGradient id="woodOverlay" x1="100%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                            <stop offset="100%" stopColor="rgba(0,0,0,0.12)" />
                        </linearGradient>
                    </defs>
                    
                    {/* Mount */}
                    <circle className="mount" cx="0" cy="0" r="5" />
                    
                    {/* Rope */}
                    <path className="rope-shadow" d={ropePath} transform="translate(2,2)" />
                    <path className="rope" d={ropePath} />
                    <path className="rope-highlight" d={ropePath} transform="translate(-0.5,-0.5)" />
                    
                    {/* Handle */}
                    <g transform={`translate(${handlePos.x}, ${handlePos.y}) rotate(${handlePos.angle})`}>
                        <rect className="cap" x="-6" y="-4" width="12" height="12" rx="2" />
                        <rect className="cap-ring" x="-5" y="0" width="10" height="1.5" rx="0.5" />
                        <rect className="cap-ring" x="-5" y="4" width="10" height="1.5" rx="0.5" />
                        
                        <ellipse className="wood" cx="0" cy="28" rx="10" ry="18" />
                        <ellipse className="wood-overlay" cx="0" cy="28" rx="10" ry="18" />
                        
                        <path className="grain" d="M-7 18 Q0 20 7 18" />
                        <path className="grain" d="M-8 25 Q0 27 8 25" />
                        <path className="grain" d="M-8 32 Q0 34 8 32" />
                        <path className="grain" d="M-6 39 Q0 40 6 39" />
                        
                        <ellipse className="shine" cx="-3" cy="22" rx="3.5" ry="7" />
                    </g>
                </svg>
            </div>
        </>
    );
}
