import { CodeBlock } from "@/components/CodeBlock";

export default function KeybindDocs() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Keybind</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Allow users to bind specific actions to keyboard keys.
        </p>
      </div>

      <div className="rounded-xl border border-border/50 bg-card p-8 flex flex-col items-center justify-center min-h-[200px] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 to-transparent"></div>
        
        {/* Visual Preview */}
        <div className="w-full max-w-sm rounded-lg border border-white/5 bg-[#0d0f14] p-4 shadow-2xl relative z-10">
          <div className="flex items-center justify-between rounded-md border border-white/5 bg-white/5 p-3 hover:bg-white/10 transition-colors">
            <h4 className="text-sm font-medium text-white">Toggle Aimbot</h4>
            <div className="rounded bg-black/50 px-2 py-1 text-xs font-mono text-white/80 border border-white/10">E</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Usage</h2>
        <CodeBlock
          code={`MainTab:CreateKeybind({
    Name = "Toggle Aimbot",
    CurrentKeybind = "E",
    HoldToInteract = false,
    Flag = "AimbotToggleKey",
    Callback = function(Keybind)
        print("Keybind activated")
    end
})`}
        />
      </div>
    </div>
  );
}
