"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ToolPage } from "@/features/schedule-tool/components/tool-page"

export function CreateSchedulePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <Header />
      <ToolPage />
      <Footer />
    </div>
  )
}
