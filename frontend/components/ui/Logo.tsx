import Image from "next/image"

export default function Logo() {
  return (
    <Image
      src="/logoCashTracker.png"
      alt="Logo CashTracker"
      width={400}
      height={120}
      className="w-full h-auto"
      priority
    />

  )
}
