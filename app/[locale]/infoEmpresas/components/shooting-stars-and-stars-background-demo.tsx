"use client"
import { ShootingStars } from "./ui/shooting-stars"
import { StarsBackground } from "./ui/stars-background"

export default function ShootingStarsAndStarsBackgroundDemo() {
  return (
    <div className="absolute inset-0 h-full w-full z-0">
      <StarsBackground
        starDensity={0.0002}
        allStarsTwinkle={true}
        twinkleProbability={0.8}
        minTwinkleSpeed={0.6}
        maxTwinkleSpeed={1.2}
      />
      <ShootingStars
        minSpeed={8}
        maxSpeed={25}
        minDelay={800}
        maxDelay={3000}
        starColor="#FF6B00"
        trailColor="#FF9900"
        starWidth={12}
        starHeight={2}
      />
    </div>
  )
}
