import { CodeBlock } from "@/components/CodeBlock";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState } from "react";

export default function ToggleDocs() {
  const [toggled, setToggled] = useState(true);

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Toggle</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A switch component to enable or disable persistent features.
        </p>
      </div>

      <div className="rounded-xl border border-border/50 bg-card p-8 flex flex-col items-center justify-center min-h-[200px] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 to-transparent"></div>
        
        {/* Visual Preview */}
        <div className="w-full max-w-sm rounded-lg border border-white/5 bg-[#0d0f14] p-4 shadow-2xl relative z-10">
          <div 
            className="flex items-center justify-between rounded-md border border-white/5 bg-white/5 p-3 transition-colors hover:bg-white/10 cursor-pointer"
            onClick={() => setToggled(!toggled)}
          >
            <div>
              <h4 className="text-sm font-medium text-white">ESP</h4>
              <p className="text-xs text-white/50">Show player ESP boxes</p>
            </div>
            <div className={`flex h-6 w-10 items-center rounded-full p-1 transition-colors ${toggled ? 'bg-violet-500 shadow-lg shadow-violet-500/20' : 'bg-black/40'}`}>
              <div className={`h-4 w-4 rounded-full bg-white transition-transform ${toggled ? 'translate-x-4' : 'translate-x-0 opacity-50'}`}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Usage</h2>
        <CodeBlock
          code={`MainTab:CreateToggle({
    Name = "ESP",
    Description = "Show player ESP boxes",
    CurrentValue = false,
    Flag = "ESPEnabled", -- Used for config saving
    Callback = function(Value)
        _G.ESP = Value
        print("ESP is now:", Value)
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
                <TableCell className="text-sm">The title of the toggle.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">Description</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">string</TableCell>
                <TableCell className="font-mono text-xs">""</TableCell>
                <TableCell className="text-sm">Subtext shown below the title.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">CurrentValue</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">boolean</TableCell>
                <TableCell className="font-mono text-xs">false</TableCell>
                <TableCell className="text-sm">The initial state of the toggle.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">Flag</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">string</TableCell>
                <TableCell className="font-mono text-xs">none</TableCell>
                <TableCell className="text-sm">Unique ID used for saving/loading configurations.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">Callback</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">function(boolean)</TableCell>
                <TableCell className="font-mono text-xs">nil</TableCell>
                <TableCell className="text-sm">Fired when the toggle changes state.</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Methods</h2>
        <CodeBlock
          code={`local MyToggle = MainTab:CreateToggle({ ... })

-- Programmatically update the state (fires callback)
MyToggle:Set(true)`}
        />
      </div>
    </div>
  );
}
