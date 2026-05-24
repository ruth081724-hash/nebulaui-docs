import { CodeBlock } from "@/components/CodeBlock";

export default function Installation() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Installation</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          How to load and initialize NebulaUI in your Roblox scripts.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Loading the Library</h2>
        <p>
          NebulaUI is loaded via a raw GitHub URL using <code>loadstring</code>. This ensures you always have the latest, most secure version of the library.
        </p>
        <CodeBlock
          filename="load.lua"
          code={`local NebulaUI = loadstring(game:HttpGet("https://raw.githubusercontent.com/nebulaui/library/main/source.lua"))()`}
        />
        <div className="rounded-md border border-primary/20 bg-primary/5 p-4 mt-4">
          <p className="text-sm text-primary-foreground/80">
            <strong className="text-primary font-semibold">Note:</strong> Make sure your exploit supports <code>loadstring</code> and <code>game:HttpGet</code>. Most modern executors do.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Creating a Window</h2>
        <p>
          Once loaded, the first step is to create a window. This acts as the container for all your tabs and components.
        </p>
        <CodeBlock
          filename="init.lua"
          code={`local Window = NebulaUI:CreateWindow({
    Name = "Nebula Hub",
    Theme = "Dark",
    LoadingTitle = "NebulaUI",
    LoadingSubtitle = "v1.2.0 — Premium UI Library",
    Keybind = "RightControl" -- Optional toggle key
})`}
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Next Steps</h2>
        <p>
          Now that you have a window, you'll want to add tabs to organize your features. Check out the <a href="/docs/configuration" className="text-primary hover:underline">Configuration</a> page to learn more about window options, or jump straight into the <a href="/components" className="text-primary hover:underline">Components</a> to start adding functionality.
        </p>
      </div>
    </div>
  );
}
