import { CodeBlock } from "@/components/CodeBlock";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState } from "react";

export default function SliderDocs() {
  const [val, setVal] = useState(16);

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Slider</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Select a numeric value within a specific range.
        </p>
      </div>

      <div className="rounded-xl border border-border/50 bg-card p-8 flex flex-col items-center justify-center min-h-[200px] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 to-transparent"></div>
        
        {/* Visual Preview */}
        <div className="w-full max-w-sm rounded-lg border border-white/5 bg-[#0d0f14] p-4 shadow-2xl relative z-10">
          <div className="flex flex-col gap-3 rounded-md border border-white/5 bg-white/5 p-4">
            <div>
              <h4 className="text-sm font-medium text-white">WalkSpeed</h4>
              <p className="text-xs text-white/50">Set your walk speed</p>
            </div>
            <div className="flex items-center gap-4">
              <input 
                type="range" 
                min="16" 
                max="200" 
                value={val} 
                onChange={(e) => setVal(Number(e.target.value))}
                className="w-full accent-primary h-1.5 bg-black/40 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
              />
              <span className="text-xs font-mono text-white/70 min-w-[24px] text-right">{val}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Usage</h2>
        <CodeBlock
          code={`MainTab:CreateSlider({
    Name = "WalkSpeed",
    Description = "Set your walk speed",
    Range = {16, 200},
    Increment = 1,
    CurrentValue = 16,
    Flag = "WalkSpeed",
    Callback = function(Value)
        game.Players.LocalPlayer.Character.Humanoid.WalkSpeed = Value
    end
})`}
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Parameters</h2>
        <div className="rounded-md border border-border/50 bg-card overflow-hidden my-6">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[150px]">Parameter</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Default</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-mono text-xs">Name</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">string</TableCell>
                <TableCell className="font-mono text-xs">none</TableCell>
                <TableCell className="text-sm">The title of the slider.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">Range</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">table</TableCell>
                <TableCell className="font-mono text-xs">none</TableCell>
                <TableCell className="text-sm">Table with min and max values, e.g. {'{0, 100}'}.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">Increment</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">number</TableCell>
                <TableCell className="font-mono text-xs">1</TableCell>
                <TableCell className="text-sm">Step value when sliding.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">CurrentValue</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">number</TableCell>
                <TableCell className="font-mono text-xs">Range[1]</TableCell>
                <TableCell className="text-sm">Default initial value.</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
