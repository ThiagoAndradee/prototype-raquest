interface RaquestIconProps {
  size?: number
  className?: string
}

export function RaquestIcon({ size = 36, className = "" }: RaquestIconProps) {
  return (
    <svg
      width={size}
      height={(size * 41) / 36} // Mantém a proporção original
      viewBox="0 0 36 41"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M34.73 9.76L17.84 0H17.21L0.32 9.75L0 10.3V29.77L0.32 30.32L17.19 40.07H17.82L34.73 30.35L35.05 29.8V10.31L34.74 9.76H34.73ZM1.26 10.66L17.53 1.28L30.41 8.71V26.74L28.29 25.52V9.93L17.54 3.73L1.26 13.07V10.66ZM18.81 31.72L27.65 26.62L29.76 27.84L20.92 32.94L18.81 31.72ZM17.5 9.05L27.03 14.54V25.51L17.51 31.01L8.01 25.53V14.54L17.5 9.05ZM18.16 7.97V5.54L27.02 10.65V13.08L18.16 7.97ZM17.5 38.78L1.26 29.41V14.56L16.88 5.55V7.96L3.37 15.76V28.22L19.6 37.59L17.51 38.8L17.5 38.78ZM6.74 25.53L4.64 26.74V16.52L6.74 15.3V25.52V25.53ZM33.78 29.44L20.92 36.86L5.31 27.84L7.4 26.64L20.91 34.44L31.67 28.23V9.45L33.78 10.67V29.44Z"
        fill="currentColor"
      />
    </svg>
  )
}
