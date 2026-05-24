import { CodeBlock } from "@/components/CodeBlock";

export default function NotificationDocs() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Notification</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Toast notifications for important alerts.
        </p>
      </div>

      <div className="rounded-xl border border-border/50 bg-card p-8 flex flex-col items-center justify-center min-h-[200px] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 to-transparent"></div>
        
        {/* Visual Preview */}
        <div className="w-full max-w-sm rounded-lg border border-white/10 bg-[#0d0f14]/90 p-4 shadow-2xl relative z-10 backdrop-blur-xl border-l-4 border-l-primary">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">N</div>
            <div>
              <h4 className="text-sm font-bold text-white">NebulaUI</h4>
              <p className="text-xs text-white/70 mt-1">Successfully loaded all modules.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Usage</h2>
        <CodeBlock
          code={`NebulaUI:Notify({
    Title = "Success",
    Content = "The operation completed.",
    Duration = 5,
    Image = "rbxassetid://7072706620" -- Optional icon
})`}
        />
      </div>
    </div>
  );
}
