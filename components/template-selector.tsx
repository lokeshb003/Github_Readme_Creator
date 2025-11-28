"use client"

import { ChevronDown } from "lucide-react"
import { useState } from "react"

interface Template {
  name: string
  content: string
}

interface TemplateSelectorProps {
  onSelect: (template: Template) => void
}

const TEMPLATES: Template[] = [
  {
    name: "Basic",
    content: `# Project Name

A brief description of your project goes here.

## Installation

\`\`\`bash
npm install project-name
\`\`\`

## Usage

\`\`\`javascript
const project = require('project-name')
\`\`\`

## License

MIT`,
  },
  {
    name: "Full Featured",
    content: `# Project Name

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A comprehensive description of your project.

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)

## Features

- ✨ Feature 1
- ✨ Feature 2
- ✨ Feature 3

## Installation

\`\`\`bash
npm install project-name
\`\`\`

## Usage

\`\`\`javascript
const project = require('project-name')
project.init()
\`\`\`

## Contributing

Contributions are welcome!

## License

MIT`,
  },
  {
    name: "Library",
    content: `# @namespace/package-name

> A powerful TypeScript/JavaScript library

## Installation

\`\`\`bash
npm install @namespace/package-name
yarn add @namespace/package-name
pnpm add @namespace/package-name
\`\`\`

## Quick Start

\`\`\`typescript
import { createClient } from '@namespace/package-name'

const client = createClient()
const result = await client.query()
\`\`\`

## API Documentation

### \`createClient(options)\`

Creates a new client instance.

**Options:**
- \`endpoint\` (string) - API endpoint
- \`timeout\` (number) - Request timeout in ms

## Examples

See the [examples](./examples) directory.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md)

## License

MIT`,
  },
  {
    name: "Open Source",
    content: `# Project Name

> Open source description

## About

Explain what this project does and why it matters.

## Quick Start

\`\`\`bash
git clone https://github.com/username/project
cd project
npm install
npm start
\`\`\`

## Contributing

We love contributions! Please read our [Contributing Guide](CONTRIBUTING.md) first.

### Development

\`\`\`bash
npm run dev
npm run test
\`\`\`

## Code of Conduct

Please read [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

## Roadmap

- [ ] Feature 1
- [ ] Feature 2
- [ ] Feature 3

## License

MIT © 2025`,
  },
]

export function TemplateSelector({ onSelect }: TemplateSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState(TEMPLATES[0])

  const handleSelect = (template: Template) => {
    setSelected(template)
    onSelect(template)
    setIsOpen(false)
  }

  return (
    <div className="w-64 border-r border-border bg-card flex flex-col">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground mb-3">Templates</h3>
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full px-3 py-2 bg-secondary border border-border rounded-lg flex items-center justify-between text-foreground hover:bg-secondary/80 transition-colors text-sm"
          >
            <span>{selected.name}</span>
            <ChevronDown size={16} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </button>
          {isOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-10">
              {TEMPLATES.map((template) => (
                <button
                  key={template.name}
                  onClick={() => handleSelect(template)}
                  className="w-full px-3 py-2 text-left hover:bg-secondary first:rounded-t-lg last:rounded-b-lg transition-colors text-sm text-foreground"
                >
                  {template.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-auto px-6 py-4">
        <p className="text-xs text-muted-foreground mb-4">Quick access templates:</p>
        <div className="space-y-2">
          {TEMPLATES.map((template) => (
            <button
              key={template.name}
              onClick={() => handleSelect(template)}
              className={`w-full px-3 py-2 rounded-lg text-sm text-left transition-colors ${
                selected.name === template.name
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {template.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
