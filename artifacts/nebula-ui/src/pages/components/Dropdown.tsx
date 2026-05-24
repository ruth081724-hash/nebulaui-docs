import { CodeBlock } from "@/components/CodeBlock";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronDown } from "lucide-react";

export default function DropdownDocs() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Dropdown</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Select one or more options from a list.
        </p>
      </div>

      <div className="rounded-xl border border-border/50 bg-card p-8 flex flex-col items-center justify-center min-h-[250px] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 to-transparent"></div>
        
        {/* Visual Preview */}
        <div className="w-full max-w-sm rounded-lg border border-white/5 bg-[#0d0f14] p-4 shadow-2xl relative z-10">
          <div className="flex flex-col gap-2 rounded-md border border-white/5 bg-white/5 p-4">
            <h4 className="text-sm font-medium text-white">Target Hitbox</h4>
            <div className="mt-1 flex items-center justify-between rounded bg-black/40 px-3 py-2 text-sm text-white/80 cursor-pointer hover:bg-black/60 transition-colors border border-white/5">
              <span>Head</span>
              <ChevronDown className="h-4 w-4 text-white/50" />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Usage</h2>
        <CodeBlock
          code={`MainTab:CreateDropdown({
    Name = "Target Hitbox",
    Options = {"Head", "Torso", "HumanoidRootPart"},
    CurrentOption = "Head",
    MultipleOptions = false,
    Flag = "HitboxDrop",
    Callback = function(Option)
        print("Selected:", Option)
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
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-mono text-xs">Options</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">table</TableCell>
                <TableCell className="text-sm">List of strings representing the choices.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">MultipleOptions</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">boolean</TableCell>
                <TableCell className="text-sm">If true, returns a table of selected options.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">CurrentOption</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">string | table</TableCell>
                <TableCell className="text-sm">The initially selected option(s).</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Methods</h2>
        <CodeBlock
          code={`local Dropdown = MainTab:CreateDropdown({ ... })

-- Update available options dynamically
Dropdown:Refresh({"New 1", "New 2", "New 3"})`}
        />
      </div>
    </div>
  );
}
