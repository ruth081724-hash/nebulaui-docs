import { CodeBlock } from "@/components/CodeBlock";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function ButtonDocs() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Button</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A standard clickable button for triggering immediate actions.
        </p>
      </div>

      <div className="rounded-xl border border-border/50 bg-card p-8 flex flex-col items-center justify-center min-h-[200px] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 to-transparent"></div>
        
        {/* Visual Preview */}
        <div className="w-full max-w-sm rounded-lg border border-white/5 bg-[#0d0f14] p-4 shadow-2xl relative z-10">
          <div className="flex items-center justify-between rounded-md border border-white/5 bg-white/5 p-3 transition-colors hover:bg-white/10 cursor-pointer active:scale-[0.98]">
            <div>
              <h4 className="text-sm font-medium text-white">Execute Script</h4>
              <p className="text-xs text-white/50">Run the main payload</p>
            </div>
            <div className="h-8 rounded bg-primary/20 px-3 py-1 flex items-center justify-center border border-primary/30">
              <span className="text-xs font-medium text-primary">Run</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Usage</h2>
        <CodeBlock
          code={`MainTab:CreateButton({
    Name = "Auto Farm",
    Description = "Automatically farms the current zone",
    Callback = function()
        print("Auto Farm enabled")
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
                <TableHead>Required</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-mono text-xs">Name</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">string</TableCell>
                <TableCell className="text-green-500">Yes</TableCell>
                <TableCell className="text-sm">The title of the button.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">Description</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">string</TableCell>
                <TableCell className="text-muted-foreground">No</TableCell>
                <TableCell className="text-sm">Subtext shown below the title.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">Callback</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">function</TableCell>
                <TableCell className="text-green-500">Yes</TableCell>
                <TableCell className="text-sm">The function to execute when clicked.</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Methods</h2>
        <p>You can interact with a button after it's created.</p>
        <CodeBlock
          code={`local MyButton = MainTab:CreateButton({
    Name = "Test",
    Callback = function() end
})

-- Update the button text
MyButton:Set("New Name")`}
        />
      </div>
    </div>
  );
}
