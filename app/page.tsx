"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { FormPanel } from "@/components/form-panel"
import { PreviewPanel } from "@/components/preview-panel"

export default function Page() {
  const initialFormData = {
    title: "Hi 👋, I'm",
    titleName: "Your Name",
    subtitle: "A passionate developer",
    work: {
      working: { name: "", link: "" },
      collaborating: { name: "", link: "" },
      helping: { name: "" },
      learning: "",
      ask: "",
      reach: "",
      projects: "",
      blogs: "",
      resume: "",
      funFact: "",
    },
    skills: {
      languages: [],
      frontend: [],
      backend: [],
      mobile: [],
      aiml: [],
      database: [],
      devops: [],
    },
  }

  const [formData, setFormData] = useState(initialFormData)

  const handleReset = () => {
    setFormData(initialFormData)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-100 dark:to-slate-900 flex flex-col overflow-hidden">
      <Header />
      <div className="flex flex-1 gap-0.5 overflow-hidden bg-gradient-to-r from-primary/5 to-accent/5">
        <FormPanel formData={formData} setFormData={setFormData} onReset={handleReset} />
        <PreviewPanel formData={formData} />
      </div>
    </div>
  )
}
