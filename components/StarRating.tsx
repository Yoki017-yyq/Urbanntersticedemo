import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  max?: number
}

export default function StarRating({ rating, max = 5 }: StarRatingProps) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? 'fill-accent text-accent' : 'text-text-secondary/20'}
          strokeWidth={1.5}
        />
      ))}
    </div>
  )
}
