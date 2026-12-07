import { Info } from "lucide-react"

interface NoticeProps {
  message: string
}

/** Advice that does not block the next step. */
export function Notice({ message }: NoticeProps) {
  return (
    <div
      role="status"
      className="flex items-start gap-2 p-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg"
    >
      <Info className="w-4 h-4 text-orange-700 dark:text-orange-400 flex-shrink-0 mt-0.5" />
      <p className="text-sm text-orange-800 dark:text-orange-300 font-medium">{message}</p>
    </div>
  )
}
