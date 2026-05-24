import { CodeBlock } from "@/components/CodeBlock";

export default function DialogDocs() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Dialog</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Modal popups for confirmations or complex interactions.
        </p>
      </div>

      <div className="rounded-xl border border-border/50 bg-card p-8 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 to-transparent"></div>
        
        {/* Visual Preview */}
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="w-full max-w-sm rounded-lg border border-white/10 bg-[#0d0f14] p-6 shadow-2xl relative z-10">
          <h3 className="text-lg font-bold text-white mb-2">Execute Script</h3>
          <p className="text-sm text-white/70 mb-6">Are you sure you want to run this? It may be detected.</p>
          <div className="flex justify-end gap-3">
            <div className="px-4 py-2 rounded bg-white/5 hover:bg-white/10 text-white text-sm font-medium cursor-pointer transition-colors border border-white/10">Cancel</div>
            <div className="px-4 py-2 rounded bg-primary hover:bg-primary/80 text-white text-sm font-medium cursor-pointer transition-colors">Confirm</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Usage</h2>
        <p>
          Dialogs block input to the rest of the window until resolved. They are useful for destructive actions.
        </p>
        <CodeBlock
          code={`local Window = NebulaUI:CreateWindow({...})

Window:Dialog({
    Title = "Warning",
    Content = "This action cannot be undone. Continue?",
    Buttons = {
        {
            Title = "Confirm",
            Callback = function()
                print("Confirmed")
            end
        },
        {
            Title = "Cancel",
            Callback = function()
                print("Cancelled")
            end
        }
    }
})`}
        />
      </div>
    </div>
  );
}
