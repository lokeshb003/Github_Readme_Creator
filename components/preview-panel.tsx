"use client"

import { Copy, Download, Check } from "lucide-react"
import { useState } from "react"

interface FormData {
  title: string
  titleName: string
  subtitle: string
  work: {
    working: { name: string; link: string }
    collaborating: { name: string; link: string }
    helping: { name: string }
    learning: string
    ask: string
    reach: string
    projects: string
    blogs: string
    resume: string
    funFact: string
  }
  skills: {
    languages: string[]
    frontend: string[]
    backend: string[]
    mobile: string[]
    aiml: string[]
    database: string[]
    devops: string[]
  }
}

interface PreviewPanelProps {
  formData: FormData
}

export function PreviewPanel({ formData }: PreviewPanelProps) {
  const [copied, setCopied] = useState(false)

  const generateMarkdown = () => {
    let markdown = ""

    // Title
    markdown += `# ${formData.title} ${formData.titleName}\n\n`

    // Subtitle
    if (formData.subtitle) {
      markdown += `${formData.subtitle}\n\n`
    }

    // Work Section
    if (
      formData.work.working.name ||
      formData.work.collaborating.name ||
      formData.work.helping.name ||
      formData.work.learning ||
      formData.work.ask ||
      formData.work.reach ||
      formData.work.projects ||
      formData.work.blogs ||
      formData.work.funFact
    ) {
      markdown += `## 👋 About Me\n\n`

      if (formData.work.working.name) {
        markdown += `- 🔭 I'm currently working on [${formData.work.working.name}](${formData.work.working.link})\n`
      }
      if (formData.work.collaborating.name) {
        markdown += `- 👯 I'm looking to collaborate on [${formData.work.collaborating.name}](${formData.work.collaborating.link})\n`
      }
      if (formData.work.helping.name) {
        markdown += `- 🤝 I'm looking for help with ${formData.work.helping.name}\n`
      }
      if (formData.work.learning) {
        markdown += `- 🌱 I'm currently learning ${formData.work.learning}\n`
      }
      if (formData.work.ask) {
        markdown += `- 💬 Ask me about ${formData.work.ask}\n`
      }
      if (formData.work.funFact) {
        markdown += `- ⚡ ${formData.work.funFact}\n`
      }
      markdown += "\n"
    }

    // Skills Section
    if (Object.values(formData.skills).some((cat) => cat.length > 0)) {
      markdown += `## 🛠️ Skills\n\n`
      if (formData.skills.languages.length > 0) {
        markdown += `**Languages:** ${formData.skills.languages.join(", ")}\n\n`
      }
      if (formData.skills.frontend.length > 0) {
        markdown += `**Frontend:** ${formData.skills.frontend.join(", ")}\n\n`
      }
      if (formData.skills.backend.length > 0) {
        markdown += `**Backend:** ${formData.skills.backend.join(", ")}\n\n`
      }
      if (formData.skills.database.length > 0) {
        markdown += `**Database:** ${formData.skills.database.join(", ")}\n\n`
      }
    }

    // Contact Section
    if (formData.work.reach) {
      markdown += `## 📫 Get in Touch\n\n`
      markdown += `- Email: ${formData.work.reach}\n`
      markdown += `\n`
    }

    // Portfolio Section
    if (formData.work.projects) {
      markdown += `## 🌐 Portfolio\n\n`
      markdown += `Check out my projects: [${formData.work.projects}](${formData.work.projects})\n\n`
    }

    return markdown
  }

  const markdown = generateMarkdown()

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(markdown))
    element.setAttribute("download", "README.md")
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="w-1/2 overflow-auto bg-card/30 dark:bg-card/20 border-l border-border/50 flex flex-col animate-slideInRight">
      <div className="sticky top-0 border-b border-border/50 bg-card/50 backdrop-blur-md px-8 py-6 flex items-center justify-between z-40">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-foreground">Preview</h2>
          <p className="text-xs text-muted-foreground">Live markdown preview</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleCopy}
            className="p-3 hover:bg-card border border-border/50 rounded-lg transition-smooth hover:border-primary/50 group"
            title="Copy to clipboard"
          >
            {copied ? (
              <Check size={18} className="text-green-500 animate-pulse-soft" />
            ) : (
              <Copy size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
            )}
          </button>
          <button
            onClick={handleDownload}
            className="p-3 hover:bg-card border border-border/50 rounded-lg transition-smooth hover:border-secondary/50 group"
            title="Download README.md"
          >
            <Download size={18} className="text-muted-foreground group-hover:text-secondary transition-colors" />
          </button>
        </div>
      </div>

      <div className="flex-1 p-8 font-mono text-sm whitespace-pre-wrap break-words text-foreground/80 overflow-auto space-y-2 animate-fadeInUp">
        {markdown ? (
          <div className="space-y-3">
            {markdown.split("\n").map((line, idx) => (
              <div
                key={idx}
                className="transition-smooth hover:text-primary hover:translate-x-1"
                style={{ animationDelay: `${0.1 + (idx % 10) * 0.02}s` }}
              >
                {line || "\n"}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground/50">
            <div className="text-center">
              <div className="text-4xl mb-3 animate-pulse-soft">✨</div>
              <p>Your README preview will appear here...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
