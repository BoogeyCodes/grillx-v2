/**
 * Hand-drawn SVG ingredients that "explode" around each hero dish, giving the
 * levitating-food look without needing a dedicated photo shoot.
 */
const shapes = {
  sesame: (
    <ellipse cx="12" cy="12" rx="3.2" ry="5.6" fill="#f3e2b8" stroke="#c9a96a" strokeWidth=".8" transform="rotate(25 12 12)" />
  ),
  tomato: (
    <g>
      <circle cx="12" cy="12" r="10" fill="#e0301e" />
      <circle cx="12" cy="12" r="7.6" fill="#f2563f" />
      <path d="M12 4.6v14.8M4.6 12h14.8" stroke="#e0301e" strokeWidth="1.4" />
      {[[8.5, 8.5], [15.5, 8.5], [8.5, 15.5], [15.5, 15.5]].map(([x, y]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="1.1" ry="1.7" fill="#ffd9a8" />
      ))}
    </g>
  ),
  lettuce: (
    <path d="M3 14c2-6 6-10 11-10 3 0 6 2 7 5-2 0-3 1-3 3 0 3-3 6-7 7-4 1-7-1-8-5Z" fill="#7cc142" stroke="#4f8a24" strokeWidth="1" />
  ),
  onion: <circle cx="12" cy="12" r="8" fill="none" stroke="#e9d6f0" strokeWidth="2.6" opacity=".9" />,
  cheese: (
    <g>
      <path d="M3 9 12 4l9 5v8l-9 4-9-4Z" fill="#ffc83d" />
      <path d="M3 9l9 4 9-4M12 13v8" stroke="#e8a414" strokeWidth="1" fill="none" />
      <circle cx="8" cy="14" r="1.2" fill="#e8a414" />
    </g>
  ),
  chili: (
    <g>
      <path d="M5 19c6 0 12-4 14-12 .4-1.6 2-1.4 1.8.2C20 15 13 21 5.5 21 4 21 3.7 19 5 19Z" fill="#d81f17" />
      <path d="M19.5 7c0-2 1-3 2.5-3.5" stroke="#3f8a2a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </g>
  ),
  pepperoni: (
    <g>
      <circle cx="12" cy="12" r="9" fill="#b3261e" />
      {[[9, 9], [15, 10], [11, 15], [15.5, 15]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="1.3" fill="#7d150f" />
      ))}
    </g>
  ),
  olive: (
    <g>
      <circle cx="12" cy="12" r="7" fill="#262119" />
      <circle cx="12" cy="12" r="2.8" fill="#0c0a09" />
    </g>
  ),
  basil: (
    <g>
      <path d="M12 2c6 4 8 11 0 20-8-9-6-16 0-20Z" fill="#3f9b3a" />
      <path d="M12 4v16" stroke="#2c7429" strokeWidth="1" />
    </g>
  ),
  jalapeno: (
    <g>
      <circle cx="12" cy="12" r="9" fill="#3d8b2f" />
      <circle cx="12" cy="12" r="6.4" fill="#a7d36b" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="12" cy="8.4" rx=".9" ry="1.5" fill="#f2f0c9" transform={`rotate(${a} 12 12)`} />
      ))}
    </g>
  ),
  peppercorn: <circle cx="12" cy="12" r="4.5" fill="#2b1d14" stroke="#4a3426" strokeWidth="1.2" />,
  garlic: (
    <path d="M12 3c-1 3-6 5-6 11a6 6 0 0 0 12 0c0-6-5-8-6-11Z" fill="#f4eee0" stroke="#d7c9a8" strokeWidth="1" />
  ),
  rosemary: (
    <g stroke="#4f7d3a" strokeWidth="1.6" strokeLinecap="round">
      <path d="M4 20 20 4" />
      {[6, 9, 12, 15].map((p) => (
        <g key={p}>
          <path d={`M${p} ${24 - p}l-3-1`} />
          <path d={`M${p} ${24 - p}l1 3`} />
        </g>
      ))}
    </g>
  ),
  fry: (
    <g>
      <rect x="9" y="1" width="6" height="22" rx="1.4" fill="#f6c34a" transform="rotate(18 12 12)" />
      <rect x="9" y="1" width="2" height="22" fill="#e6a52a" opacity=".55" transform="rotate(18 12 12)" />
    </g>
  ),
  salt: <rect x="9" y="9" width="6" height="6" rx="1" fill="#ffffff" opacity=".9" transform="rotate(20 12 12)" />,
  ketchup: <path d="M12 3c3 5 6 8 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12Z" fill="#c4161c" />,
  crumb: <path d="M6 9l5-4 7 3 1 7-6 4-6-3Z" fill="#c98a3c" stroke="#9b6424" strokeWidth=".8" />,
  parmesan: <path d="M4 16 12 5l8 11Z" fill="#fff1c4" stroke="#e7d08a" strokeWidth=".8" />,
  scallion: <circle cx="12" cy="12" r="6.5" fill="none" stroke="#6fbf3f" strokeWidth="3.4" />,
  grain: <ellipse cx="12" cy="12" rx="3" ry="7" fill="#fffaf0" stroke="#e6dcc4" strokeWidth=".8" transform="rotate(35 12 12)" />,
}

/** Which ingredients fly around which dish. */
export const particleSets = {
  burger: ['sesame', 'tomato', 'lettuce', 'onion', 'cheese', 'sesame', 'tomato', 'lettuce', 'sesame', 'cheese'],
  zinger: ['chili', 'crumb', 'lettuce', 'sesame', 'crumb', 'chili', 'onion', 'crumb', 'lettuce', 'sesame'],
  pizza: ['pepperoni', 'olive', 'basil', 'cheese', 'chili', 'pepperoni', 'olive', 'basil', 'pepperoni', 'cheese'],
  steak: ['jalapeno', 'peppercorn', 'garlic', 'rosemary', 'jalapeno', 'peppercorn', 'garlic', 'chili', 'peppercorn', 'rosemary'],
  wings: ['rosemary', 'chili', 'garlic', 'peppercorn', 'rosemary', 'chili', 'garlic', 'peppercorn', 'rosemary', 'salt'],
  club: ['tomato', 'lettuce', 'cheese', 'fry', 'onion', 'tomato', 'lettuce', 'fry', 'cheese', 'sesame'],
  fries: ['fry', 'salt', 'ketchup', 'fry', 'cheese', 'fry', 'salt', 'fry', 'ketchup', 'chili'],
  pasta: ['basil', 'chili', 'tomato', 'parmesan', 'garlic', 'basil', 'chili', 'parmesan', 'tomato', 'peppercorn'],
  wok: ['chili', 'scallion', 'garlic', 'sesame', 'scallion', 'chili', 'peppercorn', 'garlic', 'scallion', 'sesame'],
  rice: ['grain', 'scallion', 'grain', 'chili', 'grain', 'scallion', 'grain', 'garlic', 'grain', 'scallion'],
}

// Fixed layout around the dish: [left%, top%, size px, rotate°, depth]
// depth drives cursor parallax (and is mirrored in size for a sense of distance).
export const particleSlots = [
  [12, 18, 38, 20, 1.4],
  [84, 14, 30, -30, 1.0],
  [92, 48, 44, 60, 1.6],
  [80, 82, 34, -10, 1.2],
  [16, 80, 40, 40, 1.5],
  [4, 48, 28, -50, 0.8],
  [34, 6, 22, 10, 0.6],
  [64, 4, 26, 80, 0.7],
  [58, 94, 22, -70, 0.6],
  [30, 92, 26, 120, 0.8],
]

export default function Ingredient({ type, size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {shapes[type] || shapes.sesame}
    </svg>
  )
}
