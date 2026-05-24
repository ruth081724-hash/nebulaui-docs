import { CodeBlock } from "@/components/CodeBlock";

export default function InputDocs() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">TextInput</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Capture text or numeric input from the user.
        </p>
      </div>

      <div className="rounded-xl border border-border/50 bg-card p-8 flex flex-col items-center justify-center min-h-[200px] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 to-transparent"></div>
        
        {/* Visual Preview */}
        <div className="w-full max-w-sm rounded-lg border border-white/5 bg-[#0d0f14] p-4 shadow-2xl relative z-10">
          <div className="flex flex-col gap-2 rounded-md border border-white/5 bg-white/5 p-4">
            <h4 className="text-sm font-medium text-white">Player Name</h4>
            <input 
              type="text" 
              placeholder="Enter username..." 
              className="w-full rounded bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-primary border border-white/5"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Usage</h2>
        <CodeBlock
          code={`MainTab:CreateInput({
    Name = "Target Player",
    PlaceholderText = "Username here...",
    RemoveTextAfterFocusLost = false,
    Callback = function(Text)
        print("Target set to:", Text)
    end
})`}
        />
      </div>
    </div>
  );
}
