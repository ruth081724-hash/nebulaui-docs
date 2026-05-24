import { CodeBlock } from "@/components/CodeBlock";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function Configuration() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Configuration</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Detailed options for customizing the main NebulaUI window and environment.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Window Configuration</h2>
        <p>
          When calling <code>CreateWindow</code>, you pass a table of configuration options. Here is the full list of supported parameters:
        </p>
        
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
                <TableCell className="font-mono text-xs">"Window"</TableCell>
                <TableCell className="text-sm">The title displayed at the top of the UI.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">Theme</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">string</TableCell>
                <TableCell className="font-mono text-xs">"Dark"</TableCell>
                <TableCell className="text-sm">Built-in theme name ("Dark", "Purple Neon", "Crimson", "Aqua")</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">LoadingTitle</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">string</TableCell>
                <TableCell className="font-mono text-xs">"Loading..."</TableCell>
                <TableCell className="text-sm">Title shown during the initial load animation.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">LoadingSubtitle</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">string</TableCell>
                <TableCell className="font-mono text-xs">""</TableCell>
                <TableCell className="text-sm">Smaller text under the loading title.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">Keybind</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">string | Enum.KeyCode</TableCell>
                <TableCell className="font-mono text-xs">"RightControl"</TableCell>
                <TableCell className="text-sm">The key to toggle the UI visibility.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">SaveConfig</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">boolean</TableCell>
                <TableCell className="font-mono text-xs">false</TableCell>
                <TableCell className="text-sm">If true, automatically saves flag values to a file.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-xs">ConfigFolder</TableCell>
                <TableCell className="font-mono text-xs text-primary/80">string</TableCell>
                <TableCell className="font-mono text-xs">"NebulaUI"</TableCell>
                <TableCell className="text-sm">Folder name in workspace where configs are saved.</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        <CodeBlock
          filename="full_config.lua"
          code={`local Window = NebulaUI:CreateWindow({
    Name = "My Advanced Hub",
    Theme = "Purple Neon",
    LoadingTitle = "Initializing Systems...",
    LoadingSubtitle = "Injecting modules",
    Keybind = Enum.KeyCode.Insert,
    SaveConfig = true,
    ConfigFolder = "MyHubConfigs"
})`}
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border pb-2">Creating Tabs</h2>
        <p>
          Tabs are required to hold components. A window can have multiple tabs.
        </p>
        <CodeBlock
          filename="tabs.lua"
          code={`local MainTab = Window:CreateTab("Main", "home")
local CombatTab = Window:CreateTab("Combat", "swords")
local SettingsTab = Window:CreateTab("Settings", "settings")`}
        />
        <p className="text-sm text-muted-foreground mt-2">
          The second parameter is an optional lucide icon name.
        </p>
      </div>
    </div>
  );
}
