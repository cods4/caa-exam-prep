import type { Rating } from '../types'

const config: Record<Rating, { label: string; classes: string }> = {
  'not-attempted': { label: 'Not attempted', classes: 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400' },
  'needs-work': { label: 'Needs work', classes: 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-400' },
  'getting-there': { label: 'Getting there', classes: 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-400' },
  'got-it': { label: 'Got it! ✓', classes: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400' },
}

export default function RatingBadge({ rating }: { rating: Rating }) {
  const { label, classes } = config[rating]
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${classes}`}>
      {label}
    </span>
  )
}

export { config as ratingConfig }
