"use client"

import { Copy, Download } from "lucide-react"

interface EditorPanelProps {
  value: string
  onChange: (value: string) => void
}

export function EditorPanel({ value, onChange }: EditorPanelProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(value)
  }

  const handleDownload = () => {
    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(value))
    element.setAttribute("download", "README.md")
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="flex-1 flex flex-col border-r border-border bg-card">
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Editor</h2>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground"
            title="Copy to clipboard"
          >
            <Copy size={18} />
          </button>
          <button
            onClick={handleDownload}
            className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground"
            title="Download README.md"
          >
            <Download size={18} />
          </button>
        </div>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 p-6 bg-background text-foreground font-mono text-sm resize-none focus:outline-none border-0"
        placeholder="Enter your README content here..."
        spellCheck="false"
      />
    </div>
  )
}
