import { MockWindow } from "@/components/MockWindow";
import { CodeBlock } from "@/components/CodeBlock";

export default function Themes() {
  return (
    <div className="max-w-4xl space-y-12 pb-16">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Themes</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          NebulaUI includes 4 stunning built-in themes and a full API to register your own custom styles.
        </p>
      </div>

      <div className="space-y-16">
        
        {/* Dark */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Dark (Default)</h2>
          <div className="rounded-xl bg-card p-4 border border-border/50 flex justify-center">
            <MockWindow theme="Dark" title="Dark Theme" />
          </div>
        </div>

        {/* Purple Neon */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Purple Neon</h2>
          <div className="rounded-xl bg-card p-4 border border-border/50 flex justify-center">
            <MockWindow theme="Purple Neon" title="Purple Neon" />
          </div>
        </div>

        {/* Crimson */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Crimson</h2>
          <div className="rounded-xl bg-card p-4 border border-border/50 flex justify-center">
            <MockWindow theme="Crimson" title="Crimson Theme" />
          </div>
        </div>

        {/* Aqua */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Aqua</h2>
          <div className="rounded-xl bg-card p-4 border border-border/50 flex justify-center">
            <MockWindow theme="Aqua" title="Aqua Theme" />
          </div>
        </div>

        {/* Custom Themes */}
        <div className="space-y-6 pt-8 border-t border-border">
          <h2 className="text-2xl font-semibold">Custom Theme API</h2>
          <p className="text-muted-foreground">
            You can inject your own theme into NebulaUI by passing a theme table instead of a string to the <code>Theme</code> parameter.
          </p>
          <CodeBlock
            code={`local MyTheme = {
    SchemeColor = Color3.fromRGB(255, 170, 0),
    Background = Color3.fromRGB(15, 15, 15),
    Header = Color3.fromRGB(20, 20, 20),
    TextColor = Color3.fromRGB(255, 255, 255),
    ElementColor = Color3.fromRGB(20, 20, 20)
}

local Window = NebulaUI:CreateWindow({
    Name = "Custom Hub",
    Theme = MyTheme
})`}
          />
        </div>

      </div>
    </div>
  );
}
