import { CodeBlock } from "@/components/CodeBlock";

export default function Introduction() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Introduction</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Welcome to the NebulaUI documentation. Discover how to build stunning, futuristic interfaces for your Roblox scripts.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">What is NebulaUI?</h2>
        <p>
          NebulaUI is a premium, high-performance UI library designed for Lua developers. It provides a comprehensive set of beautiful, glassmorphism-styled components that are easily customizable and incredibly smooth. Whether you're building a simple farm script or a complex multi-tab hub, NebulaUI gives you the tools to make it look professional.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Key Features</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
          <li><strong className="text-foreground">Modern Aesthetic:</strong> Deep backgrounds, neon accents, and smooth glassmorphism.</li>
          <li><strong className="text-foreground">Highly Performant:</strong> Built with an optimized drawing library to ensure zero lag.</li>
          <li><strong className="text-foreground">Extensive Component Library:</strong> Everything from basic buttons to complex color pickers and keybind systems.</li>
          <li><strong className="text-foreground">Theme System:</strong> 4 built-in themes and a full API to create your own.</li>
          <li><strong className="text-foreground">Undetected:</strong> Safely parented to CoreGui to avoid standard detection methods.</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Quick Start</h2>
        <p>
          Ready to jump in? Here is the most basic example to get a window on your screen.
        </p>
        <CodeBlock
          filename="quick_start.lua"
          code={`local NebulaUI = loadstring(game:HttpGet("https://raw.githubusercontent.com/nebulaui/library/main/source.lua"))()

local Window = NebulaUI:CreateWindow({
    Name = "My First Script",
    Theme = "Dark",
    LoadingTitle = "Loading...",
    LoadingSubtitle = "Please wait"
})

local MainTab = Window:CreateTab("Main", "home")

MainTab:CreateButton({
    Name = "Hello World",
    Callback = function()
        print("Button clicked!")
    end
})`}
        />
      </div>
    </div>
  );
}
