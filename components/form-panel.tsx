"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, RotateCcw } from "lucide-react"

const SKILLS_DATA = {
  languages: [
    { id: "c", name: "C", icon: "C" },
    { id: "cplusplus", name: "C++", icon: "++" },
    { id: "csharp", name: "C#", icon: "#" },
    { id: "go", name: "Go", icon: "Go" },
    { id: "java", name: "Java", icon: "☕" },
    { id: "javascript", name: "JavaScript", icon: "JS" },
    { id: "typescript", name: "TypeScript", icon: "TS" },
    { id: "python", name: "Python", icon: "🐍" },
    { id: "rust", name: "Rust", icon: "🦀" },
  ],
  frontend: [
    { id: "react", name: "React", icon: "⚛️" },
    { id: "vue", name: "Vue.js", icon: "💚" },
    { id: "tailwind", name: "Tailwind CSS", icon: "🎨" },
    { id: "nextjs", name: "Next.js", icon: "▲" },
  ],
  backend: [
    { id: "nodejs", name: "Node.js", icon: "🟢" },
    { id: "express", name: "Express", icon: "⚡" },
    { id: "django", name: "Django", icon: "🐍" },
  ],
  database: [
    { id: "postgresql", name: "PostgreSQL", icon: "🐘" },
    { id: "mongodb", name: "MongoDB", icon: "🍃" },
    { id: "mysql", name: "MySQL", icon: "🐬" },
  ],
}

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

interface FormPanelProps {
  formData: FormData
  setFormData: (data: FormData) => void
  onReset: () => void
}

export function FormPanel({ formData, setFormData, onReset }: FormPanelProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData({ ...formData, ...updates })
  }

  const updateWork = (field: string, subField: string, value: string) => {
    setFormData({
      ...formData,
      work: {
        ...formData.work,
        [field]:
          typeof formData.work[field as keyof typeof formData.work] === "object"
            ? { ...(formData.work[field as keyof typeof formData.work] as any), [subField]: value }
            : value,
      },
    })
  }

  const toggleSkill = (category: keyof typeof formData.skills, skillId: string) => {
    const current = formData.skills[category]
    const updated = current.includes(skillId) ? current.filter((id) => id !== skillId) : [...current, skillId]
    setFormData({
      ...formData,
      skills: { ...formData.skills, [category]: updated },
    })
  }

  return (
    <div className="w-1/2 overflow-auto bg-card/30 dark:bg-card/20 border-r border-border/50 animate-slideInLeft">
      <div className="p-8 space-y-8">
        {/* Title Section */}
        <div className="space-y-4 animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-lg text-foreground">Title</h3>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-primary to-transparent rounded-full"></div>
          </div>
          <div className="flex gap-3 items-center bg-card/50 rounded-lg p-3 border border-border/50 transition-smooth hover:border-primary/30">
            <span className="text-muted-foreground text-sm">H1 👋, I'm</span>
            <Input
              value={formData.titleName}
              onChange={(e) => updateFormData({ ...formData, titleName: e.target.value })}
              placeholder="Your Name"
              className="flex-1 bg-transparent border-0 focus:ring-0 text-foreground placeholder:text-muted-foreground/50 px-0 py-0"
            />
          </div>
        </div>

        {/* Subtitle Section */}
        <div className="space-y-4 animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-lg text-foreground">Subtitle</h3>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-secondary to-transparent rounded-full"></div>
          </div>
          <div className="bg-card/50 rounded-lg p-3 border border-border/50 transition-smooth hover:border-secondary/30">
            <Input
              value={formData.subtitle}
              onChange={(e) => updateFormData({ ...formData, subtitle: e.target.value })}
              placeholder="A passionate developer"
              className="bg-transparent border-0 focus:ring-0 text-foreground placeholder:text-muted-foreground/50 px-0 py-0"
            />
          </div>
        </div>

        {/* Work Section */}
        <div className="space-y-4 animate-fadeInUp" style={{ animationDelay: "0.3s" }}>
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-lg text-foreground">Work</h3>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-accent to-transparent rounded-full"></div>
          </div>
          <div className="space-y-3 text-sm">
            {[
              { emoji: "🔭", label: "I'm currently working on", field: "working" },
              { emoji: "👯", label: "I'm looking to collaborate on", field: "collaborating" },
              { emoji: "🤝", label: "I'm looking for help with", field: "helping" },
              { emoji: "🌱", label: "I'm currently learning", field: "learning" },
              { emoji: "💬", label: "Ask me about", field: "ask" },
              { emoji: "📫", label: "How to reach me", field: "reach" },
              { emoji: "📄", label: "All of my projects are available at", field: "projects" },
              { emoji: "📝", label: "I regularly write articles on", field: "blogs" },
              { emoji: "⚡", label: "Fun fact", field: "funFact" },
            ].map((item, idx) => (
              <div
                key={item.field}
                className="transition-smooth hover:translate-x-1"
                style={{ animationDelay: `${0.3 + idx * 0.05}s` }}
              >
                <div className="flex gap-3 items-center bg-card/30 rounded-lg p-3 border border-border/50 transition-smooth hover:border-primary/30 hover:bg-card/50">
                  <span className="text-lg flex-shrink-0">{item.emoji}</span>
                  <span className="text-muted-foreground flex-shrink-0 text-xs">{item.label}</span>
                  <Input
                    value={
                      typeof formData.work[item.field as keyof typeof formData.work] === "object"
                        ? (formData.work[item.field as keyof typeof formData.work] as any).name || ""
                        : (formData.work[item.field as keyof typeof formData.work] as string)
                    }
                    onChange={(e) =>
                      typeof formData.work[item.field as keyof typeof formData.work] === "object"
                        ? updateWork(item.field, "name", e.target.value)
                        : updateWork(item.field, "", e.target.value)
                    }
                    placeholder="Enter value"
                    className="flex-1 bg-transparent border-0 focus:ring-0 text-foreground placeholder:text-muted-foreground/40 px-0 py-0"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Section */}
        <div className="space-y-5 animate-fadeInUp" style={{ animationDelay: "0.4s" }}>
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-lg text-foreground">Skills</h3>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"></div>
          </div>

          <div className="flex items-center gap-3 glass rounded-lg px-4 py-3 border border-border/50">
            <Search size={16} className="text-muted-foreground" />
            <input
              type="text"
              placeholder="Search Skills"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Skill categories */}
          {[
            { title: "Programming Languages", key: "languages" },
            { title: "Frontend Development", key: "frontend" },
            { title: "Backend Development", key: "backend" },
            { title: "Database", key: "database" },
          ].map((category, catIdx) => (
            <div key={category.key} className="space-y-3" style={{ animationDelay: `${0.4 + catIdx * 0.05}s` }}>
              <h4 className="font-semibold text-muted-foreground text-sm">{category.title}</h4>
              <div className="grid grid-cols-4 gap-3">
                {SKILLS_DATA[category.key as keyof typeof SKILLS_DATA].map((skill, idx) => (
                  <label
                    key={skill.id}
                    className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-border/50 bg-card/20 hover:bg-card/50 transition-smooth hover:border-primary/50 group animate-scaleIn"
                    style={{ animationDelay: `${0.4 + catIdx * 0.05 + idx * 0.02}s` }}
                  >
                    <Checkbox
                      checked={formData.skills[category.key as keyof typeof formData.skills].includes(skill.id)}
                      onCheckedChange={() => toggleSkill(category.key as keyof typeof formData.skills, skill.id)}
                      className="group-hover:scale-110 transition-transform duration-200"
                    />
                    <span className="text-lg group-hover:scale-125 transition-transform duration-200">
                      {skill.icon}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 sticky bottom-6 animate-fadeInUp" style={{ animationDelay: "0.5s" }}>
          <button className="flex-1 px-4 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-semibold transition-smooth hover:shadow-lg hover:shadow-primary/30 hover:scale-105 active:scale-95">
            Generate README
          </button>
          <button
            onClick={onReset}
            className="px-4 py-3 border border-border/50 text-foreground rounded-lg font-medium transition-smooth hover:bg-card/50 hover:border-accent/50 active:scale-95 flex items-center gap-2 group"
          >
            <RotateCcw size={16} className="group-hover:rotate-180 transition-transform duration-500" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </div>
  )
}
