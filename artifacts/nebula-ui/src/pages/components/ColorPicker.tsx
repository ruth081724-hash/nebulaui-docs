import { CodeBlock } from "@/components/CodeBlock";

export default function ColorPickerDocs() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">ColorPicker</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Interactive RGB color selection tool.
        </p>
      </div>

      <div className="rounded-xl border border-border/50 bg-card p-8 flex flex-col items-center justify-center min-h-[200px] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 to-transparent"></div>
        
        {/* Visual Preview */}
        <div className="w-full max-w-sm rounded-lg border border-white/5 bg-[#0d0f14] p-4 shadow-2xl relative z-10">
          <div className="flex items-center justify-between rounded-md border border-white/5 bg-white/5 p-3 hover:bg-white/10 transition-colors">
            <h4 className="text-sm font-medium text-white">ESP Color</h4>
            <div className="h-6 w-10 rounded border border-white/20 bg-red-500 shadow-lg shadow-red-500/20 cursor-pointer"></div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Usage</h2>
        <CodeBlock
          code={`MainTab:CreateColorPicker({
    Name = "ESP Color",
    Color = Color3.fromRGB(255, 0, 0),
    Flag = "ESPColor1",
    Callback = function(Value)
        print("New color:", Value)
    end
})`}
        />
      </div>
    </div>
  );
}
