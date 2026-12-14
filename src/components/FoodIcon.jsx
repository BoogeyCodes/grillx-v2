/**
 * Line icons per menu category — replaces emoji (UI/UX Pro Max pre-delivery
 * rule: "No emojis as icons"). Stroke icons on 24×24, inherit currentColor.
 */
const paths = {
  burgers: (
    <>
      <path d="M4 10.5c0-3 3.6-5 8-5s8 2 8 5" />
      <path d="M3.5 14.5h17M4 17.5c0 .9 .7 1.6 1.6 1.6h12.8c.9 0 1.6-.7 1.6-1.6" />
      <path d="M4 11h16" />
    </>
  ),
  pizza: (
    <>
      <path d="M12 3.5 20.5 20 12 18 3.5 20 12 3.5Z" />
      <circle cx="12" cy="9.5" r="1" />
      <circle cx="9.7" cy="13.5" r="1" />
      <circle cx="14.3" cy="13.5" r="1" />
    </>
  ),
  steak: (
    <>
      <path d="M5 9c0-2.2 2.6-4 6.5-4S20 7 20 10.5 16 18 11.5 18 5 15 5 12Z" />
      <circle cx="9" cy="11" r="1.3" />
    </>
  ),
  stuffchicken: (
    <>
      <path d="M14.5 4.5a4.5 4.5 0 0 1 3 7.7c-1.4 1.4-3.3 1.4-4.6 2.7-1 1-1 2.4-2 3.4a2.8 2.8 0 1 1-3.9-3.9c1-1 2.4-1 3.4-2 1.3-1.3 1.3-3.2 2.7-4.6a4.5 4.5 0 0 1 1.4-.3Z" />
      <path d="M8.2 15.8 4.5 19.5" />
    </>
  ),
  broast: (
    <>
      <path d="M12 4c3.3 0 6 2.4 6 5.4 0 1.7-.9 3.2-2.3 4.2.2 2.6-1.8 4.9-4.4 4.9-2.1 0-3.9-1.5-4.3-3.5C5.1 14.3 4 12 4 9.8 4 6.6 7.6 4 12 4Z" />
      <path d="M9 10.5h.01M12 9.5h.01M14.8 11h.01M10.5 13.5h.01" />
    </>
  ),
  wrap: (
    <>
      <path d="M6 18 18 6" />
      <path d="M8.5 20.3 3.7 15.5a1.5 1.5 0 0 1 0-2.1l9.7-9.7a1.5 1.5 0 0 1 2.1 0l4.8 4.8a1.5 1.5 0 0 1 0 2.1l-9.7 9.7a1.5 1.5 0 0 1-2.1 0Z" />
    </>
  ),
  sandwich: (
    <>
      <path d="M3.5 8 12 4l8.5 4-8.5 4-8.5-4Z" />
      <path d="M4 12.5 12 16l8-3.5M4 16 12 19.5 20 16" />
    </>
  ),
  appetizer: (
    <>
      <path d="M12 3c1.5 2.5 1 4-.5 5.5S9 12 10 14.5c-2.5-.5-4-2.5-4-5 0-.9 .3-1.8 .8-2.5C7.5 9 9 9 9.5 7.5 10 6 9 4.8 12 3Z" />
      <path d="M14 9.5c1.8 1 2.8 2.9 2.8 5A4.8 4.8 0 0 1 12 19.3 4.8 4.8 0 0 1 7.6 16" />
    </>
  ),
  pasta: (
    <>
      <path d="M3.5 13.5h17a8.5 8.5 0 0 1-17 0Z" />
      <path d="M7 10.5c0-3 1-6 2-6M11 10.5c0-3.5 1-6.5 2-6.5M15 10.5c0-3 1-5.5 2-5.5" />
    </>
  ),
  chowmein: (
    <>
      <path d="M4 12.5h16a8 8 0 0 1-16 0Z" />
      <path d="M14 11 20.5 4M16 12 21.5 7" />
      <path d="M6 10c1.5-1 3-1 4.5 0" />
    </>
  ),
  fries: (
    <>
      <path d="M6.5 9.5 6 20.2a1 1 0 0 0 1 1.1h10a1 1 0 0 0 1-1.1L17.5 9.5Z" />
      <path d="M9 9.5V5M12 9.5V3.8M15 9.5V5" />
    </>
  ),
  soup: (
    <>
      <path d="M3.5 11h17a8.5 8.5 0 0 1-17 0Z" />
      <path d="M9 7.5c0-1 .8-1.3 .8-2.3S9 3.5 9 3.5M13.5 7.5c0-1 .8-1.3 .8-2.3s-.8-1.7-.8-1.7" />
    </>
  ),
}

const Flame = (
  <path d="M12 3c1.6 2.7 1 4.4-.6 6C9.8 10.8 9 13.6 10.3 16c-2.7-.6-4.3-2.8-4.3-5.4 0-1 .4-2 1-2.8C8 9.4 9.6 9.3 10 7.6 10.5 6 9.4 4.9 12 3Zm2.3 6.8c2 1.1 3.1 3.2 3.1 5.5A5.4 5.4 0 0 1 6.9 16" />
)

export default function FoodIcon({ id, size = 22, className = '', strokeWidth = 1.6 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[id] || Flame}
    </svg>
  )
}
