/**
 * File: components/export-menu.tsx
 * Purpose: Reusable export dropdown menu component
 * Features: PDF, PowerPoint, and CSV export options
 */

"use client"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Download, FileText, FileSpreadsheet, Presentation } from "lucide-react"

interface ExportMenuProps {
  onExportPDF: () => void
  onExportPPTX: () => void
  onExportCSV: () => void
}

export function ExportMenu({ onExportPDF, onExportPPTX, onExportCSV }: ExportMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Download className="w-4 h-4" />
          Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={onExportPDF} className="gap-2 cursor-pointer">
          <FileText className="w-4 h-4" />
          Export as PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onExportPPTX} className="gap-2 cursor-pointer">
          <Presentation className="w-4 h-4" />
          Export as PowerPoint
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onExportCSV} className="gap-2 cursor-pointer">
          <FileSpreadsheet className="w-4 h-4" />
          Export as CSV
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
