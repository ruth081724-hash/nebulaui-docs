import { CodeBlock } from "@/components/CodeBlock";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Examples() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Full Examples</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Ready-to-use scripts to see how everything connects together.
        </p>
      </div>

      <Tabs defaultValue="esp" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="esp">Basic ESP</TabsTrigger>
          <TabsTrigger value="farm">Auto Farm</TabsTrigger>
          <TabsTrigger value="hub">Multi-Game Hub</TabsTrigger>
        </TabsList>
        
        <TabsContent value="esp" className="space-y-4">
          <h2 className="text-xl font-semibold">Simple ESP Script</h2>
          <p className="text-muted-foreground">A basic configuration with toggles and a color picker.</p>
          <CodeBlock
            filename="esp.lua"
            code={`local NebulaUI = loadstring(game:HttpGet("https://raw.githubusercontent.com/nebulaui/library/main/source.lua"))()

local Window = NebulaUI:CreateWindow({
    Name = "Visuals Hub",
    Theme = "Purple Neon",
    LoadingTitle = "Loading Visuals..."
})

local VisualsTab = Window:CreateTab("Visuals", "eye")

VisualsTab:CreateToggle({
    Name = "Enable ESP",
    CurrentValue = false,
    Flag = "ESP",
    Callback = function(v)
        _G.ESP = v
    end
})

VisualsTab:CreateColorPicker({
    Name = "Box Color",
    Color = Color3.fromRGB(255, 255, 255),
    Flag = "BoxColor",
    Callback = function(color)
        _G.BoxColor = color
    end
})

NebulaUI:Notify({ Title = "Loaded", Content = "Visuals Hub ready to use" })`}
          />
        </TabsContent>

        <TabsContent value="farm" className="space-y-4">
          <h2 className="text-xl font-semibold">Auto Farm Interface</h2>
          <p className="text-muted-foreground">Includes dropdowns for targeting and sliders for speed.</p>
          <CodeBlock
            filename="farm.lua"
            code={`local NebulaUI = loadstring(game:HttpGet("https://raw.githubusercontent.com/nebulaui/library/main/source.lua"))()

local Window = NebulaUI:CreateWindow({ Name = "Farm Hub", Theme = "Aqua" })
local FarmTab = Window:CreateTab("Farming", "swords")

FarmTab:CreateToggle({
    Name = "Auto Farm",
    CurrentValue = false,
    Callback = function(v)
        _G.Farming = v
    end
})

FarmTab:CreateDropdown({
    Name = "Farm Target",
    Options = {"Bandits", "Bosses", "Events"},
    CurrentOption = "Bandits",
    Callback = function(opt)
        _G.Target = opt
    end
})

FarmTab:CreateSlider({
    Name = "Attack Speed",
    Range = {1, 10},
    Increment = 1,
    CurrentValue = 5,
    Callback = function(v)
        _G.Speed = v
    end
})`}
          />
        </TabsContent>

        <TabsContent value="hub" className="space-y-4">
          <h2 className="text-xl font-semibold">Complex Hub Template</h2>
          <p className="text-muted-foreground">Multiple tabs with settings and configuration saving.</p>
          <CodeBlock
            filename="hub.lua"
            code={`local NebulaUI = loadstring(game:HttpGet("https://raw.githubusercontent.com/nebulaui/library/main/source.lua"))()

local Window = NebulaUI:CreateWindow({
    Name = "Universal Hub",
    Theme = "Dark",
    SaveConfig = true,
    ConfigFolder = "UniversalHub"
})

local Combat = Window:CreateTab("Combat", "crosshair")
local Movement = Window:CreateTab("Movement", "person")
local Settings = Window:CreateTab("Settings", "settings")

-- Combat
Combat:CreateToggle({ Name = "Aimbot", Flag = "Aim", Callback = function() end })
Combat:CreateKeybind({ Name = "Aim Key", CurrentKeybind = "E", Flag = "AimKey", Callback = function() end })

-- Movement
Movement:CreateSlider({ Name = "WalkSpeed", Range = {16, 100}, Increment = 1, CurrentValue = 16, Flag = "WS", Callback = function() end })

-- Settings
Settings:CreateButton({ Name = "Unload UI", Callback = function() NebulaUI:Destroy() end })`}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
