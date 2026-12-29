import { useState } from 'react'

export function NitrogenField() {
  const [molecules] = useState(() => {
    return Array.from({ length: 90 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 5 + Math.random() * 6,
      size: 5 + Math.random() * 7,
    }))
  })

  return (
    <div className="nitrogenField">
      {molecules.map((m) => (
        <span
          key={m.id}
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDelay: `${m.delay}s`,
            animationDuration: `${m.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
