import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

const components = [
  { name: "Button", desc: "A standard clickable button for triggering actions.", path: "/components/button" },
  { name: "Toggle", desc: "A switch to enable or disable features.", path: "/components/toggle" },
  { name: "Slider", desc: "Select a numeric value within a specific range.", path: "/components/slider" },
  { name: "Dropdown", desc: "Select one or more options from a list.", path: "/components/dropdown" },
  { name: "TextInput", desc: "Capture text or numeric input from the user.", path: "/components/input" },
  { name: "ColorPicker", desc: "Interactive RGB color selection tool.", path: "/components/colorpicker" },
  { name: "Keybind", desc: "Allow users to bind specific actions to keyboard keys.", path: "/components/keybind" },
  { name: "Notification", desc: "Toast notifications for important alerts.", path: "/components/notification" },
  { name: "Dialog", desc: "Modal popups for confirmations or complex interactions.", path: "/components/dialog" },
];

export default function ComponentsOverview() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Components</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Browse the extensive library of NebulaUI components. Everything you need to build a complex, feature-rich interface.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {components.map((comp) => (
          <Link key={comp.name} href={comp.path}>
            <div className="group relative rounded-xl border border-border/50 bg-card p-6 hover:border-primary/50 transition-all hover:bg-card/80 cursor-pointer overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{comp.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{comp.desc}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
