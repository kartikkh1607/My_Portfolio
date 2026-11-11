// The four effect libraries, loaded as one lazy chunk after hydration.
// App.jsx renders a plain version of each element until this arrives, so the
// page is complete without JavaScript and the entry bundle stays small.
import { useState } from 'react'
import { Liquid } from 'liquid-gooey'
import { BorderBeam } from 'border-beam'
import { MetalFx } from 'metal-fx'
import { ThinkingOrb } from 'thinking-orbs'

export function Beam({ theme, children }) {
  return (
    <BorderBeam size="md" colorVariant="mono" theme={theme} duration={6}>
      {children}
    </BorderBeam>
  )
}

export function Metal({ theme, children }) {
  return (
    <MetalFx variant="button" preset="silver" theme={theme}>
      {children}
    </MetalFx>
  )
}

export function Orb({ size, state, theme }) {
  return <ThinkingOrb state={state} size={size} theme={theme} aria-hidden="true" />
}

// Round contact buttons: neighbours lean toward the hovered one and merge.
export function Dock({ links }) {
  const [active, setActive] = useState(-1)
  const lean = 9
  return (
    <Liquid className="dock-row" blur={6} contrast={18} fill="var(--ink)" onMouseLeave={() => setActive(-1)}>
      {links.map((link, i) => (
        <Liquid.Item
          key={link.label}
          x={active < 0 || i === active ? 0 : i < active ? lean : -lean}
          scale={i === active ? 1.18 : 1}
          transition="bouncy"
        >
          <a
            className="dock-btn dock-btn-liquid"
            href={link.href}
            aria-label={link.label}
            title={link.label}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(-1)}
            {...link.attrs}
          >
            {link.icon}
          </a>
        </Liquid.Item>
      ))}
    </Liquid>
  )
}
