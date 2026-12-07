"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToolLabels } from "../hooks/use-tool-labels"

export type PreviewCloseMethod = "backdrop" | "button_primary" | "button_secondary"

interface PreviewDialogProps {
  isOpen: boolean
  onClose: (method: PreviewCloseMethod) => void
}

const BUTTON_CLASS =
  "w-full sm:w-auto px-6 py-3 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-[0.1em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 focus-visible:ring-offset-2"

/** Explains that the schedule itself is not generated yet. */
export function PreviewDialog({ isOpen, onClose }: PreviewDialogProps) {
  const { labels } = useToolLabels()
  const preview = labels.previewModal

  return (
    <Dialog open={isOpen} onOpenChange={(isNowOpen) => !isNowOpen && onClose("backdrop")}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{preview.title}</DialogTitle>
          <DialogDescription>{preview.lead}</DialogDescription>
        </DialogHeader>

        <div className="mt-5 space-y-4">
          {[
            { title: preview.whatWorksTitle, items: preview.whatWorksBullets },
            { title: preview.whatNextTitle, items: preview.whatNextBullets },
          ].map((section) => (
            <div
              key={section.title}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40"
            >
              <div className="text-xs font-black uppercase tracking-[0.2em] text-zinc-800 dark:text-zinc-200">
                {section.title}
              </div>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-orange-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <DialogFooter>
          <button
            type="button"
            onClick={() => onClose("button_secondary")}
            className={`${BUTTON_CLASS} border-2 border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-zinc-50 bg-white dark:bg-zinc-950 hover:border-zinc-950`}
          >
            {preview.ctaSecondary}
          </button>
          <button
            type="button"
            onClick={() => onClose("button_primary")}
            className={`${BUTTON_CLASS} bg-orange-600 dark:bg-orange-500 text-white hover:bg-orange-700`}
          >
            {preview.ctaPrimary}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
