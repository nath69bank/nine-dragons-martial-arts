import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface AnimatedDragonProps {
  className?: string
  /** Overall opacity of the whole glyph — it's meant to loom, not shout. */
  opacity?: number
}

/**
 * A living version of the crest's cobalt dragon: same gradients/geometry as
 * logo.svg's main + mini dragon, but with a feTurbulence/feDisplacementMap
 * ripple (driven every frame, not SMIL) for a serpentine "breathing" coil,
 * plus a slow sway and a pulsing eye/chi-line glint.
 */
export default function AnimatedDragon({ className = '', opacity = 1 }: AnimatedDragonProps) {
  const turbRef = useRef<SVGFETurbulenceElement>(null)
  const miniTurbRef = useRef<SVGFETurbulenceElement>(null)

  useEffect(() => {
    let raf: number
    let t = 0
    const tick = () => {
      t += 0.006
      if (turbRef.current) {
        turbRef.current.setAttribute(
          'baseFrequency',
          `${(0.012 + Math.sin(t) * 0.004).toFixed(4)} ${(0.02 + Math.cos(t * 0.7) * 0.005).toFixed(4)}`
        )
        turbRef.current.setAttribute('seed', String(Math.floor(t * 12) % 100))
      }
      if (miniTurbRef.current) {
        miniTurbRef.current.setAttribute(
          'baseFrequency',
          `${(0.02 + Math.cos(t * 1.3) * 0.006).toFixed(4)} ${(0.03 + Math.sin(t * 0.9) * 0.006).toFixed(4)}`
        )
        miniTurbRef.current.setAttribute('seed', String(Math.floor(t * 9 + 40) % 100))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <motion.svg
      viewBox="30 18 230 248"
      className={className}
      aria-hidden="true"
      style={{ opacity, transformOrigin: '150px 150px' }}
      animate={{ rotate: [-2.2, 2.2, -2.2] }}
      transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id="adBody" x1="70%" y1="10%" x2="30%" y2="90%">
          <stop offset="0%" stopColor="#3a80e0" />
          <stop offset="40%" stopColor="#1a5fc0" />
          <stop offset="80%" stopColor="#0f3d8a" />
          <stop offset="100%" stopColor="#0a2a60" />
        </linearGradient>
        <linearGradient id="adHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a8ff" />
          <stop offset="50%" stopColor="#3a80e0" />
          <stop offset="100%" stopColor="#1a5fc0" />
        </linearGradient>
        <linearGradient id="adBelly" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0b85a" />
          <stop offset="50%" stopColor="#c9a14a" />
          <stop offset="100%" stopColor="#a07830" />
        </linearGradient>
        <radialGradient id="adEyeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#20c0ff" />
          <stop offset="60%" stopColor="#0090cc" />
          <stop offset="100%" stopColor="#004466" />
        </radialGradient>
        <linearGradient id="adMini" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3a80e0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1a5fc0" stopOpacity="0.7" />
        </linearGradient>

        <filter id="adGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="blur" />
          <feFlood floodColor="#3a80e0" floodOpacity="0.65" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="shadow" />
          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="adWobble" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence
            ref={turbRef}
            type="fractalNoise"
            baseFrequency="0.012 0.02"
            numOctaves={2}
            seed={4}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={7}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter id="adMiniWobble" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence
            ref={miniTurbRef}
            type="fractalNoise"
            baseFrequency="0.02 0.03"
            numOctaves={2}
            seed={40}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={5}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      {/* ── Main dragon — same S-curve geometry as the crest ── */}
      <g filter="url(#adWobble)">
        <g filter="url(#adGlow)">
          <path
            d="M 210,62 C 230,72 238,88 225,105 C 215,118 200,118 192,128
               C 180,142 182,158 178,170 C 172,185 162,192 155,200
               C 145,212 138,225 130,238 C 122,250 108,255 98,248"
            fill="none"
            stroke="url(#adBody)"
            strokeWidth={14}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <motion.path
            d="M 210,62 C 230,72 238,88 225,105 C 215,118 200,118 192,128
               C 180,142 182,158 178,170 C 172,185 162,192 155,200
               C 145,212 138,225 130,238 C 122,250 108,255 98,248"
            fill="none"
            stroke="url(#adHighlight)"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="16 12"
            animate={{ strokeDashoffset: [0, -56] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          />

          <path
            d="M 212,65 C 228,76 234,92 220,108 C 210,122 195,122 188,132
               C 177,146 180,160 176,172 C 170,187 160,195 153,203
               C 143,215 136,228 128,240"
            fill="none"
            stroke="url(#adBelly)"
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.7}
          />

          {/* Head */}
          <ellipse cx={215} cy={72} rx={22} ry={16} fill="url(#adBody)" transform="rotate(-20,215,72)" />
          <path
            d="M 226,60 C 238,52 248,55 245,63 C 242,70 232,70 228,72"
            fill="url(#adBody)"
            stroke="url(#adHighlight)"
            strokeWidth={1.5}
          />
          <path
            d="M 222,74 C 234,78 242,76 240,84 C 237,90 228,88 222,84"
            fill="url(#adBody)"
            stroke="rgba(201,161,74,0.6)"
            strokeWidth={1}
          />

          <ellipse cx={242} cy={62} rx={2.5} ry={1.5} fill="rgba(201,161,74,0.8)" transform="rotate(-15,242,62)" />
          <ellipse cx={238} cy={65} rx={1.8} ry={1.2} fill="rgba(20,192,255,0.5)" transform="rotate(-15,238,65)" />

          <path d="M 230,70 L 234,65 L 237,70" fill="rgba(230,230,240,0.9)" stroke="none" />
          <path d="M 236,70 L 239,65.5 L 242,70" fill="rgba(230,230,240,0.9)" stroke="none" />
          <path d="M 231,75 L 234,80 L 237,75" fill="rgba(230,230,240,0.85)" stroke="none" />

          {/* Eye — pulses like a living glint */}
          <motion.g
            animate={{ scale: [1, 1.18, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '222px 66px' }}
          >
            <circle cx={222} cy={66} r={5.5} fill="url(#adEyeGlow)" />
            <circle cx={222} cy={66} r={3.5} fill="#20c0ff" />
            <circle cx={222} cy={66} r={2} fill="#80e8ff" />
            <circle cx={220.5} cy={64.5} r={0.9} fill="white" opacity={0.9} />
            <circle cx={222} cy={66} r={6.5} fill="none" stroke="rgba(0,150,200,0.5)" strokeWidth={1.2} />
          </motion.g>

          <path
            d="M 210,58 C 205,44 210,36 218,38 C 222,39 220,48 216,52"
            fill="url(#adBelly)"
            stroke="rgba(201,161,74,0.9)"
            strokeWidth={1.5}
          />
          <path
            d="M 218,56 C 215,44 222,37 228,41 C 232,44 228,52 224,54"
            fill="url(#adBelly)"
            stroke="rgba(201,161,74,0.8)"
            strokeWidth={1.5}
          />

          <path d="M 206,65 C 196,56 188,50 180,48" fill="none" stroke="url(#adBelly)" strokeWidth={2} strokeLinecap="round" />
          <path d="M 208,70 C 198,65 190,62 182,63" fill="none" stroke="url(#adBelly)" strokeWidth={1.5} strokeLinecap="round" />
          <path d="M 207,60 C 200,52 196,44 200,38" fill="none" stroke="rgba(201,161,74,0.6)" strokeWidth={1.2} strokeLinecap="round" />

          <path d="M 212,60 L 208,50 L 215,57" fill="url(#adBelly)" stroke="rgba(201,161,74,0.7)" strokeWidth={0.8} />
          <path d="M 218,58 L 216,47 L 221,56" fill="url(#adBelly)" stroke="rgba(201,161,74,0.7)" strokeWidth={0.8} />

          <g fill="url(#adBelly)" stroke="rgba(201,161,74,0.5)" strokeWidth={0.6}>
            <path d="M 200,104 L 193,95 L 198,107" />
            <path d="M 188,120 L 180,113 L 186,123" />
            <path d="M 180,138 L 171,132 L 177,141" />
            <path d="M 174,156 L 165,151 L 171,159" />
            <path d="M 168,172 L 159,168 L 165,176" />
            <path d="M 158,188 L 149,185 L 155,192" />
            <path d="M 146,204 L 137,202 L 143,209" />
            <path d="M 134,220 L 125,219 L 131,226" />
          </g>

          <g fill="none" stroke="url(#adBelly)" strokeWidth={2} strokeLinecap="round">
            <path d="M 205,118 C 215,112 222,108 228,112" />
            <path d="M 228,112 L 234,106 M 228,112 L 232,115 M 228,112 L 236,113 M 228,112 L 233,120" />
          </g>

          <g fill="none" stroke="url(#adBelly)" strokeWidth={1.8} strokeLinecap="round">
            <path d="M 180,168 C 170,162 164,160 158,164" />
            <path d="M 158,164 L 152,158 M 158,164 L 154,167 M 158,164 L 160,157 M 158,164 L 165,161" />
          </g>

          <path
            d="M 100,248 C 90,252 82,248 80,240 C 78,232 84,228 90,232 C 96,236 93,244 88,244 C 84,244 82,240 85,237"
            fill="none"
            stroke="url(#adBody)"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <path
            d="M 100,248 C 90,252 82,248 80,240 C 78,232 84,228 90,232 C 96,236 93,244 88,244 C 84,244 82,240 85,237"
            fill="none"
            stroke="url(#adHighlight)"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <path
            d="M 85,237 C 82,233 84,228 88,230 C 91,232 90,236 87,236"
            fill="none"
            stroke="url(#adBelly)"
            strokeWidth={1.5}
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* ── Mini dragon — left-side companion, same companion role as the crest ── */}
      <motion.g
        filter="url(#adMiniWobble)"
        opacity={0.85}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <g filter="url(#adGlow)">
          <path
            d="M 62,118 C 52,126 46,138 52,150 C 57,160 68,160 72,170 C 76,178 72,188 68,194"
            fill="none"
            stroke="url(#adMini)"
            strokeWidth={7}
            strokeLinecap="round"
          />
          <path
            d="M 62,118 C 52,126 46,138 52,150 C 57,160 68,160 72,170 C 76,178 72,188 68,194"
            fill="none"
            stroke="#60a8ff"
            strokeWidth={2.5}
            strokeLinecap="round"
            opacity={0.6}
          />
          <ellipse cx={67} cy={112} rx={10} ry={8} fill="url(#adMini)" transform="rotate(15,67,112)" />
          <circle cx={70} cy={109} r={2.5} fill="url(#adEyeGlow)" />
          <circle cx={70} cy={109} r={1.5} fill="#20c0ff" />
          <path d="M 62,106 C 59,100 62,96 65,98" fill="none" stroke="url(#adBelly)" strokeWidth={1.5} strokeLinecap="round" />
          <path d="M 75,110 C 80,107 84,109 88,107" fill="none" stroke="rgba(201,161,74,0.7)" strokeWidth={1.2} strokeLinecap="round" />
          <g fill="none" stroke="rgba(201,161,74,0.8)" strokeWidth={1.2} strokeLinecap="round">
            <path d="M 54,150 L 48,146 M 54,150 L 50,153 M 54,150 L 46,151" />
          </g>
          <g fill="rgba(201,161,74,0.6)" stroke="none">
            <path d="M 62,130 L 57,124 L 63,132" />
            <path d="M 64,144 L 59,138 L 65,146" />
            <path d="M 68,160 L 63,154 L 69,162" />
          </g>
        </g>
      </motion.g>
    </motion.svg>
  )
}
