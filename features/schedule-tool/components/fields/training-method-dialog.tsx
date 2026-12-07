"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { TrainingMethodId } from "../../domain/options"
import { useToolLabels } from "../../hooks/use-tool-labels"

interface TrainingMethodDialogProps {
  /** The method to explain; the dialog is closed when null. */
  method: TrainingMethodId | null
  onClose: () => void
}

export function TrainingMethodDialog({ method, onClose }: TrainingMethodDialogProps) {
  const { labels } = useToolLabels()
  const info = method ? labels.trainingMethod.methods[method] : null

  return (
    <Dialog open={info !== null} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{info?.name}</DialogTitle>
          {info?.description && <DialogDescription>{info.description}</DialogDescription>}
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}
