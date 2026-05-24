import { CodeBlock } from "@/components/CodeBlock";

export default function ApiReference() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">API Reference</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Core methods for interacting with the NebulaUI library environment.
        </p>
      </div>

      <div className="space-y-12">
        
        {/* Core Environment */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">NebulaUI (Root)</h2>
          
          <div className="space-y-6">
            <div className="bg-card rounded-xl p-6 border border-border/50">
              <h3 className="text-lg font-mono font-bold text-primary mb-2">NebulaUI:CreateWindow(Config)</h3>
              <p className="text-muted-foreground mb-4">Initializes a new UI window. Only one window should be created per script.</p>
              <CodeBlock code={`local Window = NebulaUI:CreateWindow({ Name = "Hub" })`} />
            </div>

            <div className="bg-card rounded-xl p-6 border border-border/50">
              <h3 className="text-lg font-mono font-bold text-primary mb-2">NebulaUI:Notify(Config)</h3>
              <p className="text-muted-foreground mb-4">Displays a toast notification on the screen.</p>
              <CodeBlock code={`NebulaUI:Notify({ Title = "Alert", Content = "Message" })`} />
            </div>
            
            <div className="bg-card rounded-xl p-6 border border-border/50">
              <h3 className="text-lg font-mono font-bold text-primary mb-2">NebulaUI:Destroy()</h3>
              <p className="text-muted-foreground mb-4">Completely removes the UI from the game and disconnects all events.</p>
            </div>
          </div>
        </div>

        {/* Window Methods */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Window</h2>
          
          <div className="space-y-6">
            <div className="bg-card rounded-xl p-6 border border-border/50">
              <h3 className="text-lg font-mono font-bold text-primary mb-2">Window:CreateTab(Name, Icon)</h3>
              <p className="text-muted-foreground mb-4">Creates a new tab section in the UI.</p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border/50">
              <h3 className="text-lg font-mono font-bold text-primary mb-2">Window:SelectTab(TabName)</h3>
              <p className="text-muted-foreground mb-4">Programmatically switches to the specified tab.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
