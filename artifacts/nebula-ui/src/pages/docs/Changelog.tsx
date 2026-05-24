export default function Changelog() {
  return (
    <div className="max-w-3xl space-y-8 pb-16">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Changelog</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Latest updates and improvements to the NebulaUI library.
        </p>
      </div>

      <div className="relative border-l border-border/50 ml-3 md:ml-6 space-y-12">
        
        {/* v1.2.0 */}
        <div className="relative pl-8">
          <div className="absolute w-4 h-4 bg-primary rounded-full left-[-8.5px] top-1 shadow-[0_0_10px_rgba(124,58,237,0.5)]"></div>
          <h2 className="text-2xl font-bold">v1.2.0</h2>
          <div className="text-muted-foreground text-sm mb-4 font-mono">October 15, 2023</div>
          <ul className="list-disc pl-5 space-y-2 text-foreground/90">
            <li>Added <code className="text-primary font-mono px-1">Aqua</code> and <code className="text-primary font-mono px-1">Crimson</code> themes.</li>
            <li>Introduced the new Dialog component for modal confirmations.</li>
            <li>Improved rendering performance on low-end executors.</li>
            <li>Added <code className="text-primary font-mono px-1">SaveConfig</code> and <code className="text-primary font-mono px-1">ConfigFolder</code> options for automatic state persistence.</li>
            <li>Fixed a bug where dropdowns would clip outside the window bounds.</li>
          </ul>
        </div>

        {/* v1.1.0 */}
        <div className="relative pl-8">
          <div className="absolute w-4 h-4 bg-muted-foreground/50 rounded-full left-[-8.5px] top-1"></div>
          <h2 className="text-2xl font-bold text-muted-foreground">v1.1.0</h2>
          <div className="text-muted-foreground text-sm mb-4 font-mono">September 02, 2023</div>
          <ul className="list-disc pl-5 space-y-2 text-foreground/80">
            <li>Added the Notification system.</li>
            <li>Added support for Lucide icons in tabs.</li>
            <li>Sliders now support floating-point increments.</li>
            <li>Improved keybind detection logic.</li>
          </ul>
        </div>

        {/* v1.0.0 */}
        <div className="relative pl-8">
          <div className="absolute w-4 h-4 bg-muted-foreground/50 rounded-full left-[-8.5px] top-1"></div>
          <h2 className="text-2xl font-bold text-muted-foreground">v1.0.0</h2>
          <div className="text-muted-foreground text-sm mb-4 font-mono">August 10, 2023</div>
          <ul className="list-disc pl-5 space-y-2 text-foreground/80">
            <li>Initial public release.</li>
            <li>Core components: Button, Toggle, Slider, Dropdown, Input, ColorPicker, Keybind.</li>
            <li>Dark and Purple Neon themes available.</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
