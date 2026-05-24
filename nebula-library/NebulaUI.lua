--[[
    NebulaUI v1.2.0
    Premium Roblox UI Library
    
    Features:
    - Glassmorphism design
    - Smooth TweenService animations
    - Full component suite
    - Multi-theme support
    - Config save/load
    - Mobile support
    - Executor detection
    
    Load:
    local NebulaUI = loadstring(game:HttpGet("https://raw.githubusercontent.com/nebulaui/library/main/source.lua"))()
--]]

local NebulaUI = {}
NebulaUI.__index = NebulaUI
NebulaUI.Version = "1.2.0"
NebulaUI.Flags = {}
NebulaUI._windows = {}
NebulaUI._notifications = {}
NebulaUI._config = {}
NebulaUI._configPath = "NebulaUI/configs/"
NebulaUI._theme = nil

-- ─────────────────────────────────────────────────────────────
-- Services
-- ─────────────────────────────────────────────────────────────

local Players          = game:GetService("Players")
local TweenService     = game:GetService("TweenService")
local RunService       = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")
local HttpService      = game:GetService("HttpService")
local CoreGui          = game:GetService("CoreGui")
local StarterGui       = game:GetService("StarterGui")
local Stats            = game:GetService("Stats")

local LocalPlayer = Players.LocalPlayer
local Mouse       = LocalPlayer:GetMouse()

-- ─────────────────────────────────────────────────────────────
-- Themes
-- ─────────────────────────────────────────────────────────────

local Themes = {
    Dark = {
        Background      = Color3.fromHex("0d0f14"),
        Surface         = Color3.fromHex("13161e"),
        SurfaceAlt      = Color3.fromHex("1a1e2a"),
        Accent          = Color3.fromHex("7c3aed"),
        AccentHover     = Color3.fromHex("8b5cf6"),
        AccentGlow      = Color3.fromHex("7c3aed"),
        Text            = Color3.fromHex("e2e8f0"),
        TextMuted       = Color3.fromHex("64748b"),
        Border          = Color3.fromHex("1e2433"),
        Toggle          = Color3.fromHex("22c55e"),
        Danger          = Color3.fromHex("ef4444"),
        TabBar          = Color3.fromHex("0f1117"),
    },
    ["Purple Neon"] = {
        Background      = Color3.fromHex("08050f"),
        Surface         = Color3.fromHex("0e0a1a"),
        SurfaceAlt      = Color3.fromHex("160f2a"),
        Accent          = Color3.fromHex("a855f7"),
        AccentHover     = Color3.fromHex("c084fc"),
        AccentGlow      = Color3.fromHex("c084fc"),
        Text            = Color3.fromHex("f0e6ff"),
        TextMuted       = Color3.fromHex("7c6a9e"),
        Border          = Color3.fromHex("1c1030"),
        Toggle          = Color3.fromHex("a855f7"),
        Danger          = Color3.fromHex("f43f5e"),
        TabBar          = Color3.fromHex("06030d"),
    },
    Crimson = {
        Background      = Color3.fromHex("0f0508"),
        Surface         = Color3.fromHex("1a080d"),
        SurfaceAlt      = Color3.fromHex("220b12"),
        Accent          = Color3.fromHex("dc2626"),
        AccentHover     = Color3.fromHex("ef4444"),
        AccentGlow      = Color3.fromHex("ef4444"),
        Text            = Color3.fromHex("ffe4e6"),
        TextMuted       = Color3.fromHex("9f6772"),
        Border          = Color3.fromHex("2a0d14"),
        Toggle          = Color3.fromHex("dc2626"),
        Danger          = Color3.fromHex("f97316"),
        TabBar          = Color3.fromHex("0a0306"),
    },
    Aqua = {
        Background      = Color3.fromHex("030f14"),
        Surface         = Color3.fromHex("071820"),
        SurfaceAlt      = Color3.fromHex("0a2030"),
        Accent          = Color3.fromHex("06b6d4"),
        AccentHover     = Color3.fromHex("22d3ee"),
        AccentGlow      = Color3.fromHex("22d3ee"),
        Text            = Color3.fromHex("e0f7ff"),
        TextMuted       = Color3.fromHex("4a7f8f"),
        Border          = Color3.fromHex("0d2a36"),
        Toggle          = Color3.fromHex("06b6d4"),
        Danger          = Color3.fromHex("f43f5e"),
        TabBar          = Color3.fromHex("020b10"),
    },
}

-- ─────────────────────────────────────────────────────────────
-- Tween Helpers
-- ─────────────────────────────────────────────────────────────

local function Tween(obj, props, duration, style, direction)
    local info = TweenInfo.new(
        duration or 0.25,
        style or Enum.EasingStyle.Quart,
        direction or Enum.EasingDirection.Out
    )
    local t = TweenService:Create(obj, info, props)
    t:Play()
    return t
end

local function TweenColor(obj, prop, from, to, duration)
    local step = 0
    local conn
    conn = RunService.Heartbeat:Connect(function(dt)
        step = step + dt / (duration or 0.25)
        if step >= 1 then
            obj[prop] = to
            conn:Disconnect()
        else
            obj[prop] = from:Lerp(to, step)
        end
    end)
end

-- ─────────────────────────────────────────────────────────────
-- Utility
-- ─────────────────────────────────────────────────────────────

local function Create(class, props, children)
    local obj = Instance.new(class)
    for k, v in pairs(props or {}) do
        if k ~= "Parent" then
            obj[k] = v
        end
    end
    for _, child in ipairs(children or {}) do
        child.Parent = obj
    end
    if props and props.Parent then
        obj.Parent = props.Parent
    end
    return obj
end

local function MakeDraggable(frame, handle)
    local dragging = false
    local dragStart, startPos

    handle = handle or frame

    handle.InputBegan:Connect(function(input)
        if input.UserInputType == Enum.UserInputType.MouseButton1
        or input.UserInputType == Enum.UserInputType.Touch then
            dragging  = true
            dragStart = input.Position
            startPos  = frame.Position
        end
    end)

    handle.InputEnded:Connect(function(input)
        if input.UserInputType == Enum.UserInputType.MouseButton1
        or input.UserInputType == Enum.UserInputType.Touch then
            dragging = false
        end
    end)

    UserInputService.InputChanged:Connect(function(input)
        if dragging and (
            input.UserInputType == Enum.UserInputType.MouseMovement
            or input.UserInputType == Enum.UserInputType.Touch
        ) then
            local delta = input.Position - dragStart
            frame.Position = UDim2.new(
                startPos.X.Scale,
                startPos.X.Offset + delta.X,
                startPos.Y.Scale,
                startPos.Y.Offset + delta.Y
            )
        end
    end)
end

local function GetExecutor()
    if syn then return "Synapse X"
    elseif KRNL_LOADED then return "KRNL"
    elseif CARBON then return "Carbon"
    elseif FLUXUS then return "Fluxus"
    elseif getexecutorname then return getexecutorname()
    else return "Unknown"
    end
end

local function GetPing()
    return math.floor(Stats.Network.ServerStatsItem["Data Ping"]:GetValue())
end

local function GetFPS()
    return math.floor(1 / RunService.Heartbeat:Wait())
end

local function Round(n, d)
    local m = 10 ^ (d or 0)
    return math.floor(n * m + 0.5) / m
end

-- ─────────────────────────────────────────────────────────────
-- Executor Compatibility
-- ─────────────────────────────────────────────────────────────

local function WriteFile(path, data)
    if writefile then writefile(path, data) end
end

local function ReadFile(path)
    if readfile then return readfile(path) end
    return nil
end

local function IsFile(path)
    if isfile then return isfile(path) end
    return false
end

local function MakeFolder(path)
    if makefolder then
        if not isfolder or not isfolder(path) then
            makefolder(path)
        end
    end
end

-- ─────────────────────────────────────────────────────────────
-- Screen GUI Root
-- ─────────────────────────────────────────────────────────────

local NebulaRoot
pcall(function()
    if gethui then
        NebulaRoot = gethui()
    elseif CoreGui then
        NebulaRoot = CoreGui
    end
end)
if not NebulaRoot then
    NebulaRoot = LocalPlayer.PlayerGui
end

local ScreenGui = Create("ScreenGui", {
    Name            = "NebulaUI_v" .. NebulaUI.Version,
    ZIndexBehavior  = Enum.ZIndexBehavior.Sibling,
    ResetOnSpawn    = false,
    DisplayOrder    = 999,
    Parent          = NebulaRoot,
})

pcall(function()
    StarterGui:SetCore("TopbarEnabled", false)
end)

-- ─────────────────────────────────────────────────────────────
-- Notification System
-- ─────────────────────────────────────────────────────────────

local NotifContainer = Create("Frame", {
    Name              = "NotifContainer",
    Size              = UDim2.new(0, 320, 1, 0),
    Position          = UDim2.new(1, -340, 0, 0),
    BackgroundTransparency = 1,
    Parent            = ScreenGui,
})

Create("UIListLayout", {
    FillDirection     = Enum.FillDirection.Vertical,
    HorizontalAlignment = Enum.HorizontalAlignment.Right,
    VerticalAlignment = Enum.VerticalAlignment.Bottom,
    Padding           = UDim.new(0, 8),
    SortOrder         = Enum.SortOrder.LayoutOrder,
    Parent            = NotifContainer,
})

Create("UIPadding", {
    PaddingBottom     = UDim.new(0, 16),
    PaddingRight      = UDim.new(0, 0),
    Parent            = NotifContainer,
})

function NebulaUI:Notify(opts)
    opts = opts or {}
    local theme = NebulaUI._theme or Themes.Dark
    local title    = opts.Title    or "NebulaUI"
    local content  = opts.Content  or ""
    local duration = opts.Duration or 5
    local subTitle = opts.SubTitle or nil

    local card = Create("Frame", {
        Name              = "Notification",
        Size              = UDim2.new(1, 0, 0, 0),
        AutomaticSize     = Enum.AutomaticSize.Y,
        BackgroundColor3  = theme.Surface,
        BackgroundTransparency = 0.1,
        ClipsDescendants  = true,
        Parent            = NotifContainer,
    })

    Create("UICorner",  { CornerRadius = UDim.new(0, 10), Parent = card })
    Create("UIStroke",  {
        Color        = theme.Accent,
        Thickness    = 1,
        Transparency = 0.4,
        Parent       = card,
    })

    Create("UIPadding", {
        PaddingTop    = UDim.new(0, 12),
        PaddingBottom = UDim.new(0, 12),
        PaddingLeft   = UDim.new(0, 14),
        PaddingRight  = UDim.new(0, 14),
        Parent        = card,
    })

    local inner = Create("Frame", {
        Name              = "Inner",
        Size              = UDim2.new(1, 0, 0, 0),
        AutomaticSize     = Enum.AutomaticSize.Y,
        BackgroundTransparency = 1,
        Parent            = card,
    })

    Create("UIListLayout", {
        FillDirection     = Enum.FillDirection.Vertical,
        Padding           = UDim.new(0, 4),
        SortOrder         = Enum.SortOrder.LayoutOrder,
        Parent            = inner,
    })

    local accentBar = Create("Frame", {
        Name    = "AccentBar",
        Size    = UDim2.new(0, 3, 0, 50),
        Position = UDim2.new(0, 0, 0, 0),
        BackgroundColor3 = theme.Accent,
        Parent  = card,
    })
    Create("UICorner", { CornerRadius = UDim.new(0, 2), Parent = accentBar })

    Create("TextLabel", {
        Name              = "Title",
        Text              = title,
        Font              = Enum.Font.GothamBold,
        TextSize          = 14,
        TextColor3        = theme.Text,
        TextXAlignment    = Enum.TextXAlignment.Left,
        Size              = UDim2.new(1, 0, 0, 18),
        BackgroundTransparency = 1,
        Parent            = inner,
    })

    if subTitle then
        Create("TextLabel", {
            Text              = subTitle,
            Font              = Enum.Font.Gotham,
            TextSize          = 11,
            TextColor3        = theme.Accent,
            TextXAlignment    = Enum.TextXAlignment.Left,
            Size              = UDim2.new(1, 0, 0, 14),
            BackgroundTransparency = 1,
            Parent            = inner,
        })
    end

    Create("TextLabel", {
        Name              = "Content",
        Text              = content,
        Font              = Enum.Font.Gotham,
        TextSize          = 12,
        TextColor3        = theme.TextMuted,
        TextXAlignment    = Enum.TextXAlignment.Left,
        TextWrapped       = true,
        Size              = UDim2.new(1, 0, 0, 0),
        AutomaticSize     = Enum.AutomaticSize.Y,
        BackgroundTransparency = 1,
        Parent            = inner,
    })

    local bar = Create("Frame", {
        Name             = "ProgressBar",
        Size             = UDim2.new(1, 0, 0, 2),
        BackgroundColor3 = theme.Accent,
        Parent           = card,
    })
    Create("UICorner", { CornerRadius = UDim.new(0, 1), Parent = bar })

    card.Size = UDim2.new(1, 0, 0, 0)
    card.BackgroundTransparency = 1

    Tween(card, { BackgroundTransparency = 0.1 }, 0.3)
    Tween(bar, { Size = UDim2.new(0, 0, 0, 2) }, duration, Enum.EasingStyle.Linear, Enum.EasingDirection.In)

    task.delay(duration, function()
        Tween(card, { BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 0) }, 0.3)
        task.delay(0.35, function()
            card:Destroy()
        end)
    end)
end

-- ─────────────────────────────────────────────────────────────
-- Loading Screen
-- ─────────────────────────────────────────────────────────────

function NebulaUI:CreateLoadingScreen(opts)
    opts = opts or {}
    local theme     = NebulaUI._theme or Themes.Dark
    local title     = opts.Title    or "NebulaUI"
    local subtitle  = opts.Subtitle or "Loading..."
    local duration  = opts.Duration or 2

    local screen = Create("Frame", {
        Name             = "LoadingScreen",
        Size             = UDim2.new(1, 0, 1, 0),
        BackgroundColor3 = theme.Background,
        ZIndex           = 999,
        Parent           = ScreenGui,
    })

    Create("TextLabel", {
        Text             = title,
        Font             = Enum.Font.GothamBold,
        TextSize         = 32,
        TextColor3       = theme.Text,
        Size             = UDim2.new(1, 0, 0, 40),
        Position         = UDim2.new(0, 0, 0.45, 0),
        BackgroundTransparency = 1,
        ZIndex           = 1000,
        Parent           = screen,
    })

    Create("TextLabel", {
        Text             = subtitle,
        Font             = Enum.Font.Gotham,
        TextSize         = 14,
        TextColor3       = theme.TextMuted,
        Size             = UDim2.new(1, 0, 0, 20),
        Position         = UDim2.new(0, 0, 0.52, 0),
        BackgroundTransparency = 1,
        ZIndex           = 1000,
        Parent           = screen,
    })

    local barBg = Create("Frame", {
        Size             = UDim2.new(0, 300, 0, 4),
        Position         = UDim2.new(0.5, -150, 0.58, 0),
        BackgroundColor3 = theme.Border,
        ZIndex           = 1000,
        Parent           = screen,
    })
    Create("UICorner", { CornerRadius = UDim.new(0, 2), Parent = barBg })

    local barFill = Create("Frame", {
        Size             = UDim2.new(0, 0, 1, 0),
        BackgroundColor3 = theme.Accent,
        ZIndex           = 1001,
        Parent           = barBg,
    })
    Create("UICorner", { CornerRadius = UDim.new(0, 2), Parent = barFill })

    Tween(barFill, { Size = UDim2.new(1, 0, 1, 0) }, duration, Enum.EasingStyle.Quad)

    task.delay(duration, function()
        Tween(screen, { BackgroundTransparency = 1 }, 0.5)
        task.delay(0.6, function()
            screen:Destroy()
        end)
    end)
end

-- ─────────────────────────────────────────────────────────────
-- Window
-- ─────────────────────────────────────────────────────────────

function NebulaUI:CreateWindow(opts)
    opts = opts or {}

    local themeName = opts.Theme or "Dark"
    local theme     = Themes[themeName] or Themes.Dark

    if opts.Theme and type(opts.Theme) == "table" then
        theme = opts.Theme
    end

    NebulaUI._theme = theme

    if opts.LoadingTitle then
        NebulaUI:CreateLoadingScreen({
            Title    = opts.LoadingTitle,
            Subtitle = opts.LoadingSubtitle or "Loading...",
            Duration = opts.LoadingDuration or 2,
        })
    end

    local Window = {}
    Window._tabs       = {}
    Window._activeTab  = nil
    Window._minimized  = false
    Window._theme      = theme
    Window._opts       = opts

    -- ── Root frame ──────────────────────────────────────────

    local winFrame = Create("Frame", {
        Name             = opts.Name or "NebulaUI",
        Size             = UDim2.new(0, opts.Width or 580, 0, opts.Height or 420),
        Position         = UDim2.new(0.5, -(opts.Width or 580) / 2, 0.5, -(opts.Height or 420) / 2),
        BackgroundColor3 = theme.Background,
        ClipsDescendants = false,
        Parent           = ScreenGui,
    })
    Create("UICorner",  { CornerRadius = UDim.new(0, 12), Parent = winFrame })
    Create("UIStroke",  {
        Color        = theme.Border,
        Thickness    = 1,
        Parent       = winFrame,
    })

    -- Glow effect
    local glow = Create("ImageLabel", {
        Name             = "Glow",
        Size             = UDim2.new(1, 80, 1, 80),
        Position         = UDim2.new(0, -40, 0, -40),
        BackgroundTransparency = 1,
        Image            = "rbxassetid://7072706620",
        ImageColor3      = theme.AccentGlow,
        ImageTransparency = 0.85,
        ZIndex           = -1,
        Parent           = winFrame,
    })

    -- ── Title bar ────────────────────────────────────────────

    local titleBar = Create("Frame", {
        Name             = "TitleBar",
        Size             = UDim2.new(1, 0, 0, 44),
        BackgroundColor3 = theme.Surface,
        Parent           = winFrame,
    })
    Create("UICorner",  { CornerRadius = UDim.new(0, 12), Parent = titleBar })

    -- Accent line under title bar
    Create("Frame", {
        Size             = UDim2.new(1, 0, 0, 1),
        Position         = UDim2.new(0, 0, 1, -1),
        BackgroundColor3 = theme.Border,
        Parent           = titleBar,
    })

    local titleLabel = Create("TextLabel", {
        Name             = "Title",
        Text             = opts.Name or "NebulaUI",
        Font             = Enum.Font.GothamBold,
        TextSize         = 15,
        TextColor3       = theme.Text,
        TextXAlignment   = Enum.TextXAlignment.Left,
        Size             = UDim2.new(1, -120, 1, 0),
        Position         = UDim2.new(0, 16, 0, 0),
        BackgroundTransparency = 1,
        Parent           = titleBar,
    })

    -- Version label
    Create("TextLabel", {
        Text             = "v" .. NebulaUI.Version,
        Font             = Enum.Font.Gotham,
        TextSize         = 10,
        TextColor3       = theme.Accent,
        Position         = UDim2.new(0, 0, 0, 28),
        Size             = UDim2.new(0, 200, 0, 12),
        TextXAlignment   = Enum.TextXAlignment.Left,
        BackgroundTransparency = 1,
        Parent           = titleBar,
    })

    -- Controls (minimize, close)
    local controls = Create("Frame", {
        Size             = UDim2.new(0, 60, 0, 24),
        Position         = UDim2.new(1, -72, 0.5, -12),
        BackgroundTransparency = 1,
        Parent           = titleBar,
    })

    local function MakeControl(color, icon, xPos)
        local btn = Create("TextButton", {
            Size             = UDim2.new(0, 22, 0, 22),
            Position         = UDim2.new(0, xPos, 0, 0),
            BackgroundColor3 = color,
            Text             = icon,
            Font             = Enum.Font.GothamBold,
            TextSize         = 11,
            TextColor3       = Color3.fromRGB(255, 255, 255),
            Parent           = controls,
        })
        Create("UICorner", { CornerRadius = UDim.new(1, 0), Parent = btn })
        return btn
    end

    local minimizeBtn = MakeControl(Color3.fromHex("f59e0b"), "-", 0)
    local closeBtn    = MakeControl(Color3.fromHex("ef4444"), "×", 30)

    -- ── FPS / Ping watermark ─────────────────────────────────

    if opts.ShowInfo ~= false then
        local infoLabel = Create("TextLabel", {
            Name             = "InfoBar",
            Size             = UDim2.new(0, 200, 0, 14),
            Position         = UDim2.new(0.5, -100, 1, -20),
            BackgroundTransparency = 1,
            Font             = Enum.Font.Gotham,
            TextSize         = 10,
            TextColor3       = theme.TextMuted,
            Parent           = winFrame,
        })
        RunService.Heartbeat:Connect(function()
            pcall(function()
                local fps  = math.floor(1 / RunService.Heartbeat:Wait())
                local ping = math.floor(Stats.Network.ServerStatsItem["Data Ping"]:GetValue())
                infoLabel.Text = string.format(
                    "FPS: %d  |  Ping: %dms  |  %s",
                    fps, ping, GetExecutor()
                )
            end)
        end)
    end

    -- ── Watermark ────────────────────────────────────────────

    if opts.Watermark then
        local wm = Create("TextLabel", {
            Name             = "Watermark",
            Text             = opts.Watermark,
            Font             = Enum.Font.GothamBold,
            TextSize         = 12,
            TextColor3       = theme.Text,
            Size             = UDim2.new(0, 200, 0, 28),
            Position         = UDim2.new(0, 8, 0, -36),
            BackgroundColor3 = theme.Surface,
            Parent           = winFrame,
        })
        Create("UICorner",  { CornerRadius = UDim.new(0, 6), Parent = wm })
        Create("UIStroke",  { Color = theme.Border, Thickness = 1, Parent = wm })
        Create("UIPadding", { PaddingLeft = UDim.new(0, 10), Parent = wm })
    end

    -- ── Tab bar ───────────────────────────────────────────────

    local tabBar = Create("Frame", {
        Name             = "TabBar",
        Size             = UDim2.new(0, 160, 1, -44),
        Position         = UDim2.new(0, 0, 0, 44),
        BackgroundColor3 = theme.TabBar,
        Parent           = winFrame,
    })
    Create("UICorner",  { CornerRadius = UDim.new(0, 0), Parent = tabBar })

    local tabList = Create("ScrollingFrame", {
        Name                  = "TabList",
        Size                  = UDim2.new(1, 0, 1, -8),
        Position              = UDim2.new(0, 0, 0, 8),
        BackgroundTransparency = 1,
        ScrollBarThickness    = 0,
        CanvasSize            = UDim2.new(0, 0, 0, 0),
        AutomaticCanvasSize   = Enum.AutomaticSize.Y,
        Parent                = tabBar,
    })

    Create("UIListLayout", {
        FillDirection     = Enum.FillDirection.Vertical,
        Padding           = UDim.new(0, 2),
        SortOrder         = Enum.SortOrder.LayoutOrder,
        Parent            = tabList,
    })

    Create("UIPadding", {
        PaddingLeft   = UDim.new(0, 8),
        PaddingRight  = UDim.new(0, 8),
        Parent        = tabList,
    })

    -- ── Content area ─────────────────────────────────────────

    local contentArea = Create("Frame", {
        Name             = "ContentArea",
        Size             = UDim2.new(1, -160, 1, -44),
        Position         = UDim2.new(0, 160, 0, 44),
        BackgroundColor3 = theme.Background,
        ClipsDescendants = true,
        Parent           = winFrame,
    })
    Create("UICorner", { CornerRadius = UDim.new(0, 12), Parent = contentArea })

    -- Drag
    MakeDraggable(winFrame, titleBar)

    -- Minimize
    minimizeBtn.MouseButton1Click:Connect(function()
        Window._minimized = not Window._minimized
        if Window._minimized then
            Tween(winFrame, { Size = UDim2.new(0, opts.Width or 580, 0, 44) }, 0.3)
        else
            Tween(winFrame, { Size = UDim2.new(0, opts.Width or 580, 0, opts.Height or 420) }, 0.3)
        end
    end)

    -- Close
    closeBtn.MouseButton1Click:Connect(function()
        Tween(winFrame, { BackgroundTransparency = 1, Size = UDim2.new(0, 0, 0, 0) }, 0.3)
        task.delay(0.35, function()
            winFrame:Destroy()
        end)
    end)

    -- ── Tab API ───────────────────────────────────────────────

    function Window:CreateTab(name, icon)
        local Tab = {}
        Tab._elements   = {}
        Tab._name       = name
        Tab._active     = false

        local tabBtn = Create("TextButton", {
            Name             = name .. "_Tab",
            Size             = UDim2.new(1, 0, 0, 36),
            BackgroundColor3 = theme.SurfaceAlt,
            BackgroundTransparency = 1,
            Text             = "",
            Parent           = tabList,
        })
        Create("UICorner", { CornerRadius = UDim.new(0, 8), Parent = tabBtn })

        local tabLabel = Create("TextLabel", {
            Text             = name,
            Font             = Enum.Font.Gotham,
            TextSize         = 13,
            TextColor3       = theme.TextMuted,
            TextXAlignment   = Enum.TextXAlignment.Left,
            Size             = UDim2.new(1, -12, 1, 0),
            Position         = UDim2.new(0, 12, 0, 0),
            BackgroundTransparency = 1,
            Parent           = tabBtn,
        })

        -- Tab content scroll frame
        local tabContent = Create("ScrollingFrame", {
            Name                  = name .. "_Content",
            Size                  = UDim2.new(1, 0, 1, 0),
            BackgroundTransparency = 1,
            ScrollBarThickness    = 3,
            ScrollBarImageColor3  = theme.Accent,
            CanvasSize            = UDim2.new(0, 0, 0, 0),
            AutomaticCanvasSize   = Enum.AutomaticSize.Y,
            Visible               = false,
            Parent                = contentArea,
        })

        Create("UIListLayout", {
            FillDirection     = Enum.FillDirection.Vertical,
            Padding           = UDim.new(0, 6),
            SortOrder         = Enum.SortOrder.LayoutOrder,
            Parent            = tabContent,
        })

        Create("UIPadding", {
            PaddingTop    = UDim.new(0, 10),
            PaddingBottom = UDim.new(0, 10),
            PaddingLeft   = UDim.new(0, 12),
            PaddingRight  = UDim.new(0, 12),
            Parent        = tabContent,
        })

        local function SelectTab()
            for _, t in ipairs(Window._tabs) do
                t._content.Visible = false
                Tween(t._btn, { BackgroundTransparency = 1 }, 0.15)
                t._label.TextColor3 = theme.TextMuted
                t._label.Font = Enum.Font.Gotham
            end
            tabContent.Visible = true
            Tween(tabBtn, { BackgroundTransparency = 0 }, 0.15)
            tabLabel.TextColor3 = theme.Text
            tabLabel.Font = Enum.Font.GothamBold
            Window._activeTab = Tab
        end

        tabBtn.MouseButton1Click:Connect(SelectTab)

        Tab._btn     = tabBtn
        Tab._label   = tabLabel
        Tab._content = tabContent

        table.insert(Window._tabs, Tab)

        if #Window._tabs == 1 then
            SelectTab()
        end

        -- ── Element helpers ───────────────────────────────────

        local function MakeElement(height)
            local el = Create("Frame", {
                Size             = UDim2.new(1, 0, 0, height or 42),
                BackgroundColor3 = theme.Surface,
                Parent           = tabContent,
            })
            Create("UICorner", { CornerRadius = UDim.new(0, 8), Parent = el })
            Create("UIStroke", {
                Color        = theme.Border,
                Thickness    = 1,
                Transparency = 0.5,
                Parent       = el,
            })
            return el
        end

        local function MakeLabel(parent, text, size, color, font, xAlign)
            return Create("TextLabel", {
                Text              = text or "",
                Font              = font or Enum.Font.Gotham,
                TextSize          = size or 13,
                TextColor3        = color or theme.Text,
                TextXAlignment    = xAlign or Enum.TextXAlignment.Left,
                Size              = UDim2.new(0, 200, 1, 0),
                Position          = UDim2.new(0, 12, 0, 0),
                BackgroundTransparency = 1,
                Parent            = parent,
            })
        end

        -- ── Section ───────────────────────────────────────────

        function Tab:CreateSection(name)
            local sec = Create("Frame", {
                Size             = UDim2.new(1, 0, 0, 24),
                BackgroundTransparency = 1,
                Parent           = tabContent,
            })
            Create("TextLabel", {
                Text             = string.upper(name or "SECTION"),
                Font             = Enum.Font.GothamBold,
                TextSize         = 10,
                TextColor3       = theme.Accent,
                TextXAlignment   = Enum.TextXAlignment.Left,
                Size             = UDim2.new(1, 0, 1, 0),
                BackgroundTransparency = 1,
                Parent           = sec,
            })
            Create("Frame", {
                Size             = UDim2.new(1, -80, 0, 1),
                Position         = UDim2.new(0, 76, 0.5, 0),
                BackgroundColor3 = theme.Border,
                Parent           = sec,
            })
        end

        -- ── Button ────────────────────────────────────────────

        function Tab:CreateButton(opts)
            opts = opts or {}
            local el = MakeElement(42)

            MakeLabel(el, opts.Name or "Button")

            if opts.Description then
                Create("TextLabel", {
                    Text              = opts.Description,
                    Font              = Enum.Font.Gotham,
                    TextSize          = 11,
                    TextColor3        = theme.TextMuted,
                    TextXAlignment    = Enum.TextXAlignment.Left,
                    Size              = UDim2.new(0, 200, 0, 14),
                    Position          = UDim2.new(0, 12, 1, -18),
                    BackgroundTransparency = 1,
                    Parent            = el,
                })
                el.Size = UDim2.new(1, 0, 0, 56)
            end

            local btn = Create("TextButton", {
                Text             = opts.Icon or "Run",
                Font             = Enum.Font.GothamBold,
                TextSize         = 12,
                TextColor3       = Color3.fromRGB(255, 255, 255),
                Size             = UDim2.new(0, 64, 0, 26),
                Position         = UDim2.new(1, -76, 0.5, -13),
                BackgroundColor3 = theme.Accent,
                Parent           = el,
            })
            Create("UICorner", { CornerRadius = UDim.new(0, 6), Parent = btn })

            btn.MouseEnter:Connect(function()
                Tween(btn, { BackgroundColor3 = theme.AccentHover }, 0.15)
            end)
            btn.MouseLeave:Connect(function()
                Tween(btn, { BackgroundColor3 = theme.Accent }, 0.15)
            end)
            btn.MouseButton1Click:Connect(function()
                if opts.Callback then
                    task.spawn(opts.Callback)
                end
            end)

            return el
        end

        -- ── Toggle ────────────────────────────────────────────

        function Tab:CreateToggle(opts)
            opts = opts or {}
            local el    = MakeElement(42)
            local value = opts.CurrentValue or false

            MakeLabel(el, opts.Name or "Toggle")

            if opts.Description then
                Create("TextLabel", {
                    Text              = opts.Description,
                    Font              = Enum.Font.Gotham,
                    TextSize          = 11,
                    TextColor3        = theme.TextMuted,
                    TextXAlignment    = Enum.TextXAlignment.Left,
                    Size              = UDim2.new(0, 200, 0, 14),
                    Position          = UDim2.new(0, 12, 1, -18),
                    BackgroundTransparency = 1,
                    Parent            = el,
                })
                el.Size = UDim2.new(1, 0, 0, 56)
            end

            local track = Create("Frame", {
                Size             = UDim2.new(0, 44, 0, 24),
                Position         = UDim2.new(1, -56, 0.5, -12),
                BackgroundColor3 = value and theme.Toggle or theme.Border,
                Parent           = el,
            })
            Create("UICorner", { CornerRadius = UDim.new(1, 0), Parent = track })

            local knob = Create("Frame", {
                Size             = UDim2.new(0, 18, 0, 18),
                Position         = value
                    and UDim2.new(1, -21, 0.5, -9)
                    or  UDim2.new(0, 3, 0.5, -9),
                BackgroundColor3 = Color3.fromRGB(255, 255, 255),
                Parent           = track,
            })
            Create("UICorner", { CornerRadius = UDim.new(1, 0), Parent = knob })

            local btn = Create("TextButton", {
                Text             = "",
                Size             = UDim2.new(1, 0, 1, 0),
                BackgroundTransparency = 1,
                Parent           = el,
            })

            local function SetValue(v)
                value = v
                Tween(track, {
                    BackgroundColor3 = v and theme.Toggle or theme.Border
                }, 0.2)
                Tween(knob, {
                    Position = v
                        and UDim2.new(1, -21, 0.5, -9)
                        or  UDim2.new(0, 3, 0.5, -9)
                }, 0.2)
                if opts.Flag then
                    NebulaUI.Flags[opts.Flag] = v
                end
                if opts.Callback then
                    task.spawn(opts.Callback, v)
                end
            end

            btn.MouseButton1Click:Connect(function()
                SetValue(not value)
            end)

            if opts.Flag then
                NebulaUI.Flags[opts.Flag] = value
            end

            local api = { Set = SetValue, Get = function() return value end }
            return api
        end

        -- ── Slider ────────────────────────────────────────────

        function Tab:CreateSlider(opts)
            opts = opts or {}
            local el    = MakeElement(56)
            local range = opts.Range or {0, 100}
            local step  = opts.Increment or 1
            local value = opts.CurrentValue or range[1]

            MakeLabel(el, opts.Name or "Slider")

            local valLabel = Create("TextLabel", {
                Text             = tostring(value),
                Font             = Enum.Font.GothamBold,
                TextSize         = 12,
                TextColor3       = theme.Accent,
                Size             = UDim2.new(0, 50, 0, 20),
                Position         = UDim2.new(1, -62, 0, 10),
                TextXAlignment   = Enum.TextXAlignment.Right,
                BackgroundTransparency = 1,
                Parent           = el,
            })

            local track = Create("Frame", {
                Size             = UDim2.new(1, -24, 0, 4),
                Position         = UDim2.new(0, 12, 1, -18),
                BackgroundColor3 = theme.Border,
                Parent           = el,
            })
            Create("UICorner", { CornerRadius = UDim.new(1, 0), Parent = track })

            local pct = (value - range[1]) / (range[2] - range[1])

            local fill = Create("Frame", {
                Size             = UDim2.new(pct, 0, 1, 0),
                BackgroundColor3 = theme.Accent,
                Parent           = track,
            })
            Create("UICorner", { CornerRadius = UDim.new(1, 0), Parent = fill })

            local handle = Create("Frame", {
                Size             = UDim2.new(0, 14, 0, 14),
                Position         = UDim2.new(pct, -7, 0.5, -7),
                BackgroundColor3 = Color3.fromRGB(255, 255, 255),
                Parent           = track,
            })
            Create("UICorner", { CornerRadius = UDim.new(1, 0), Parent = handle })

            local dragging = false

            local function UpdateSlider(x)
                local abs    = track.AbsolutePosition.X
                local w      = track.AbsoluteSize.X
                local clamped = math.clamp((x - abs) / w, 0, 1)
                local raw     = range[1] + (range[2] - range[1]) * clamped
                local snapped = math.floor(raw / step + 0.5) * step
                snapped       = math.clamp(snapped, range[1], range[2])
                local p       = (snapped - range[1]) / (range[2] - range[1])

                value = snapped
                valLabel.Text = tostring(snapped)
                fill.Size     = UDim2.new(p, 0, 1, 0)
                handle.Position = UDim2.new(p, -7, 0.5, -7)

                if opts.Flag then NebulaUI.Flags[opts.Flag] = snapped end
                if opts.Callback then task.spawn(opts.Callback, snapped) end
            end

            track.InputBegan:Connect(function(inp)
                if inp.UserInputType == Enum.UserInputType.MouseButton1 then
                    dragging = true
                    UpdateSlider(inp.Position.X)
                end
            end)

            UserInputService.InputEnded:Connect(function(inp)
                if inp.UserInputType == Enum.UserInputType.MouseButton1 then
                    dragging = false
                end
            end)

            UserInputService.InputChanged:Connect(function(inp)
                if dragging and inp.UserInputType == Enum.UserInputType.MouseMovement then
                    UpdateSlider(inp.Position.X)
                end
            end)

            if opts.Flag then NebulaUI.Flags[opts.Flag] = value end

            local api = {
                Set = function(v)
                    value = math.clamp(v, range[1], range[2])
                    local p = (value - range[1]) / (range[2] - range[1])
                    valLabel.Text = tostring(value)
                    fill.Size     = UDim2.new(p, 0, 1, 0)
                    handle.Position = UDim2.new(p, -7, 0.5, -7)
                    if opts.Flag then NebulaUI.Flags[opts.Flag] = value end
                end,
                Get = function() return value end
            }
            return api
        end

        -- ── Dropdown ─────────────────────────────────────────

        function Tab:CreateDropdown(opts)
            opts = opts or {}
            local el      = MakeElement(42)
            local options = opts.Options or {}
            local multi   = opts.MultipleOptions or false
            local current = opts.CurrentOption or (multi and {} or {options[1]})
            local open    = false

            MakeLabel(el, opts.Name or "Dropdown")

            local displayBtn = Create("TextButton", {
                Text             = multi and table.concat(current, ", ") or (current[1] or "Select"),
                Font             = Enum.Font.Gotham,
                TextSize         = 12,
                TextColor3       = theme.Text,
                Size             = UDim2.new(0, 130, 0, 26),
                Position         = UDim2.new(1, -142, 0.5, -13),
                BackgroundColor3 = theme.SurfaceAlt,
                TextTruncate     = Enum.TextTruncate.AtEnd,
                Parent           = el,
            })
            Create("UICorner", { CornerRadius = UDim.new(0, 6), Parent = displayBtn })
            Create("UIStroke", { Color = theme.Border, Thickness = 1, Parent = displayBtn })

            local dropdown = Create("Frame", {
                Name             = "Dropdown",
                Size             = UDim2.new(0, 130, 0, 0),
                Position         = UDim2.new(1, -142, 1, 4),
                BackgroundColor3 = theme.Surface,
                ClipsDescendants = true,
                Visible          = false,
                ZIndex           = 10,
                Parent           = el,
            })
            Create("UICorner",  { CornerRadius = UDim.new(0, 8), Parent = dropdown })
            Create("UIStroke",  { Color = theme.Border, Thickness = 1, Parent = dropdown })

            local ddList = Create("ScrollingFrame", {
                Size                  = UDim2.new(1, 0, 1, 0),
                BackgroundTransparency = 1,
                ScrollBarThickness    = 2,
                ScrollBarImageColor3  = theme.Accent,
                CanvasSize            = UDim2.new(0, 0, 0, 0),
                AutomaticCanvasSize   = Enum.AutomaticSize.Y,
                Parent                = dropdown,
            })

            Create("UIListLayout", {
                FillDirection = Enum.FillDirection.Vertical,
                Padding       = UDim.new(0, 2),
                Parent        = ddList,
            })
            Create("UIPadding", {
                PaddingTop   = UDim.new(0, 4),
                PaddingBottom = UDim.new(0, 4),
                PaddingLeft  = UDim.new(0, 4),
                PaddingRight = UDim.new(0, 4),
                Parent       = ddList,
            })

            local function IsSelected(opt)
                for _, v in ipairs(current) do
                    if v == opt then return true end
                end
                return false
            end

            local function UpdateDisplay()
                if multi then
                    displayBtn.Text = #current > 0 and table.concat(current, ", ") or "Select"
                else
                    displayBtn.Text = current[1] or "Select"
                end
            end

            local optBtns = {}

            for _, opt in ipairs(options) do
                local ob = Create("TextButton", {
                    Text             = opt,
                    Font             = IsSelected(opt) and Enum.Font.GothamBold or Enum.Font.Gotham,
                    TextSize         = 12,
                    TextColor3       = IsSelected(opt) and theme.Accent or theme.Text,
                    Size             = UDim2.new(1, 0, 0, 28),
                    BackgroundColor3 = IsSelected(opt) and theme.SurfaceAlt or theme.Surface,
                    BackgroundTransparency = IsSelected(opt) and 0 or 1,
                    Parent           = ddList,
                })
                Create("UICorner", { CornerRadius = UDim.new(0, 6), Parent = ob })
                table.insert(optBtns, { btn = ob, opt = opt })

                ob.MouseButton1Click:Connect(function()
                    if multi then
                        local found = false
                        for i, v in ipairs(current) do
                            if v == opt then
                                table.remove(current, i)
                                found = true
                                break
                            end
                        end
                        if not found then table.insert(current, opt) end
                    else
                        current = { opt }
                        open = false
                        Tween(dropdown, { Size = UDim2.new(0, 130, 0, 0) }, 0.2)
                        task.delay(0.2, function() dropdown.Visible = false end)
                    end

                    for _, entry in ipairs(optBtns) do
                        local sel = IsSelected(entry.opt)
                        entry.btn.TextColor3 = sel and theme.Accent or theme.Text
                        entry.btn.Font       = sel and Enum.Font.GothamBold or Enum.Font.Gotham
                        Tween(entry.btn, {
                            BackgroundTransparency = sel and 0 or 1
                        }, 0.15)
                    end

                    UpdateDisplay()
                    if opts.Flag then NebulaUI.Flags[opts.Flag] = multi and current or current[1] end
                    if opts.Callback then
                        task.spawn(opts.Callback, multi and current or current[1])
                    end
                end)
            end

            displayBtn.MouseButton1Click:Connect(function()
                open = not open
                if open then
                    dropdown.Visible = true
                    local h = math.min(#options * 32 + 8, 160)
                    Tween(dropdown, { Size = UDim2.new(0, 130, 0, h) }, 0.2)
                else
                    Tween(dropdown, { Size = UDim2.new(0, 130, 0, 0) }, 0.2)
                    task.delay(0.2, function() dropdown.Visible = false end)
                end
            end)

            if opts.Flag then
                NebulaUI.Flags[opts.Flag] = multi and current or current[1]
            end

            local api = {
                Set = function(v)
                    if multi then current = v
                    else current = { v } end
                    UpdateDisplay()
                end,
                Get = function()
                    return multi and current or current[1]
                end,
                Refresh = function(newOpts)
                    options = newOpts
                end,
            }
            return api
        end

        -- ── TextInput ─────────────────────────────────────────

        function Tab:CreateInput(opts)
            opts = opts or {}
            local el = MakeElement(42)

            MakeLabel(el, opts.Name or "Input")

            local box = Create("TextBox", {
                Text             = opts.CurrentValue or "",
                PlaceholderText  = opts.PlaceholderText or "Enter text...",
                Font             = Enum.Font.Gotham,
                TextSize         = 12,
                TextColor3       = theme.Text,
                PlaceholderColor3 = theme.TextMuted,
                Size             = UDim2.new(0, 140, 0, 26),
                Position         = UDim2.new(1, -152, 0.5, -13),
                BackgroundColor3 = theme.SurfaceAlt,
                ClearTextOnFocus = opts.ClearTextOnFocus ~= false,
                Parent           = el,
            })
            Create("UICorner", { CornerRadius = UDim.new(0, 6), Parent = box })
            Create("UIStroke", { Color = theme.Border, Thickness = 1, Parent = box })
            Create("UIPadding", { PaddingLeft = UDim.new(0, 8), Parent = box })

            box.Focused:Connect(function()
                Tween(box, { BackgroundColor3 = theme.Surface }, 0.15)
            end)

            box.FocusLost:Connect(function(enter)
                Tween(box, { BackgroundColor3 = theme.SurfaceAlt }, 0.15)
                if opts.Callback then
                    task.spawn(opts.Callback, box.Text, enter)
                end
                if opts.Flag then NebulaUI.Flags[opts.Flag] = box.Text end
            end)

            if opts.Flag then NebulaUI.Flags[opts.Flag] = opts.CurrentValue or "" end

            local api = {
                Set = function(v)
                    box.Text = v
                    if opts.Flag then NebulaUI.Flags[opts.Flag] = v end
                end,
                Get = function() return box.Text end,
            }
            return api
        end

        -- ── Keybind ───────────────────────────────────────────

        function Tab:CreateKeybind(opts)
            opts = opts or {}
            local el      = MakeElement(42)
            local binding = opts.CurrentKeybind or Enum.KeyCode.LeftControl
            local holding = false

            MakeLabel(el, opts.Name or "Keybind")

            local keyBtn = Create("TextButton", {
                Text             = tostring(binding.Name),
                Font             = Enum.Font.GothamBold,
                TextSize         = 11,
                TextColor3       = theme.Text,
                Size             = UDim2.new(0, 80, 0, 26),
                Position         = UDim2.new(1, -92, 0.5, -13),
                BackgroundColor3 = theme.SurfaceAlt,
                Parent           = el,
            })
            Create("UICorner", { CornerRadius = UDim.new(0, 6), Parent = keyBtn })
            Create("UIStroke", { Color = theme.Border, Thickness = 1, Parent = keyBtn })

            local listening = false

            keyBtn.MouseButton1Click:Connect(function()
                listening = true
                keyBtn.Text = "..."
                keyBtn.TextColor3 = theme.Accent
            end)

            UserInputService.InputBegan:Connect(function(input, gpe)
                if listening and input.UserInputType == Enum.UserInputType.Keyboard then
                    binding  = input.KeyCode
                    listening = false
                    keyBtn.Text = tostring(binding.Name)
                    keyBtn.TextColor3 = theme.Text
                    if opts.Flag then NebulaUI.Flags[opts.Flag] = binding end
                    if opts.Callback then task.spawn(opts.Callback, binding, false) end
                elseif not listening and input.KeyCode == binding then
                    if opts.HoldToInteract then
                        holding = true
                        if opts.Callback then task.spawn(opts.Callback, binding, true) end
                    else
                        if opts.Callback then task.spawn(opts.Callback, binding, false) end
                    end
                end
            end)

            UserInputService.InputEnded:Connect(function(input)
                if input.KeyCode == binding and holding then
                    holding = false
                end
            end)

            if opts.Flag then NebulaUI.Flags[opts.Flag] = binding end

            local api = {
                Set = function(v)
                    binding = v
                    keyBtn.Text = tostring(v.Name)
                    if opts.Flag then NebulaUI.Flags[opts.Flag] = v end
                end,
                Get = function() return binding end,
            }
            return api
        end

        -- ── ColorPicker ───────────────────────────────────────

        function Tab:CreateColorPicker(opts)
            opts = opts or {}
            local el    = MakeElement(42)
            local color = opts.Color or Color3.fromRGB(255, 100, 100)

            MakeLabel(el, opts.Name or "Color")

            local preview = Create("TextButton", {
                Text             = "",
                Size             = UDim2.new(0, 36, 0, 26),
                Position         = UDim2.new(1, -48, 0.5, -13),
                BackgroundColor3 = color,
                Parent           = el,
            })
            Create("UICorner", { CornerRadius = UDim.new(0, 6), Parent = preview })
            Create("UIStroke", { Color = theme.Border, Thickness = 1, Parent = preview })

            -- Simplified color picker panel
            local panel = Create("Frame", {
                Size             = UDim2.new(0, 200, 0, 0),
                Position         = UDim2.new(1, -210, 1, 4),
                BackgroundColor3 = theme.Surface,
                ClipsDescendants = true,
                Visible          = false,
                ZIndex           = 20,
                Parent           = el,
            })
            Create("UICorner",  { CornerRadius = UDim.new(0, 10), Parent = panel })
            Create("UIStroke",  { Color = theme.Border, Thickness = 1, Parent = panel })

            local open = false
            preview.MouseButton1Click:Connect(function()
                open = not open
                if open then
                    panel.Visible = true
                    Tween(panel, { Size = UDim2.new(0, 200, 0, 180) }, 0.2)
                else
                    Tween(panel, { Size = UDim2.new(0, 200, 0, 0) }, 0.2)
                    task.delay(0.2, function() panel.Visible = false end)
                end
            end)

            Create("UIPadding", {
                PaddingTop   = UDim.new(0, 8),
                PaddingLeft  = UDim.new(0, 8),
                PaddingRight = UDim.new(0, 8),
                Parent       = panel,
            })

            local channels = {"R", "G", "B"}
            local vals = { color.R * 255, color.G * 255, color.B * 255 }

            local function UpdateColor()
                color = Color3.fromRGB(vals[1], vals[2], vals[3])
                Tween(preview, { BackgroundColor3 = color }, 0.1)
                if opts.Flag then NebulaUI.Flags[opts.Flag] = color end
                if opts.Callback then task.spawn(opts.Callback, color) end
            end

            local yPos = 8
            for i, ch in ipairs(channels) do
                Create("TextLabel", {
                    Text     = ch,
                    Font     = Enum.Font.GothamBold,
                    TextSize = 11,
                    TextColor3 = theme.TextMuted,
                    Size     = UDim2.new(0, 12, 0, 16),
                    Position = UDim2.new(0, 0, 0, yPos),
                    BackgroundTransparency = 1,
                    ZIndex   = 21,
                    Parent   = panel,
                })

                local bar = Create("Frame", {
                    Size     = UDim2.new(1, -24, 0, 6),
                    Position = UDim2.new(0, 16, 0, yPos + 5),
                    BackgroundColor3 = theme.Border,
                    ZIndex   = 21,
                    Parent   = panel,
                })
                Create("UICorner", { CornerRadius = UDim.new(1, 0), Parent = bar })

                local fillColor = i == 1 and Color3.fromRGB(220, 50, 50)
                    or i == 2 and Color3.fromRGB(50, 200, 50)
                    or Color3.fromRGB(50, 100, 220)

                local barFill = Create("Frame", {
                    Size     = UDim2.new(vals[i] / 255, 0, 1, 0),
                    BackgroundColor3 = fillColor,
                    ZIndex   = 22,
                    Parent   = bar,
                })
                Create("UICorner", { CornerRadius = UDim.new(1, 0), Parent = barFill })

                local draggingBar = false
                bar.InputBegan:Connect(function(inp)
                    if inp.UserInputType == Enum.UserInputType.MouseButton1 then
                        draggingBar = true
                    end
                end)
                UserInputService.InputEnded:Connect(function(inp)
                    if inp.UserInputType == Enum.UserInputType.MouseButton1 then
                        draggingBar = false
                    end
                end)
                UserInputService.InputChanged:Connect(function(inp)
                    if draggingBar and inp.UserInputType == Enum.UserInputType.MouseMovement then
                        local p = math.clamp((inp.Position.X - bar.AbsolutePosition.X) / bar.AbsoluteSize.X, 0, 1)
                        vals[i] = math.floor(p * 255)
                        barFill.Size = UDim2.new(p, 0, 1, 0)
                        UpdateColor()
                    end
                end)

                yPos = yPos + 36
            end

            if opts.Flag then NebulaUI.Flags[opts.Flag] = color end

            local api = {
                Set = function(v)
                    color = v
                    preview.BackgroundColor3 = v
                    vals = { v.R * 255, v.G * 255, v.B * 255 }
                    if opts.Flag then NebulaUI.Flags[opts.Flag] = v end
                end,
                Get = function() return color end,
            }
            return api
        end

        -- ── Label ─────────────────────────────────────────────

        function Tab:CreateLabel(text)
            local el = Create("Frame", {
                Size             = UDim2.new(1, 0, 0, 28),
                BackgroundTransparency = 1,
                Parent           = tabContent,
            })
            local lbl = Create("TextLabel", {
                Text             = text or "",
                Font             = Enum.Font.Gotham,
                TextSize         = 13,
                TextColor3       = theme.TextMuted,
                TextXAlignment   = Enum.TextXAlignment.Left,
                Size             = UDim2.new(1, 0, 1, 0),
                BackgroundTransparency = 1,
                TextWrapped      = true,
                Parent           = el,
            })
            return {
                Set = function(v) lbl.Text = v end,
                Get = function() return lbl.Text end,
            }
        end

        return Tab
    end

    -- ── Dialog System ─────────────────────────────────────────

    function Window:Dialog(opts)
        opts = opts or {}
        local theme = Window._theme

        local overlay = Create("Frame", {
            Size             = UDim2.new(1, 0, 1, 0),
            BackgroundColor3 = Color3.fromRGB(0, 0, 0),
            BackgroundTransparency = 0.5,
            ZIndex           = 50,
            Parent           = ScreenGui,
        })

        local dialog = Create("Frame", {
            Size             = UDim2.new(0, 360, 0, 0),
            AutomaticSize    = Enum.AutomaticSize.Y,
            Position         = UDim2.new(0.5, -180, 0.5, -100),
            BackgroundColor3 = theme.Surface,
            ZIndex           = 51,
            Parent           = ScreenGui,
        })
        Create("UICorner",  { CornerRadius = UDim.new(0, 12), Parent = dialog })
        Create("UIStroke",  { Color = theme.Accent, Thickness = 1, Transparency = 0.5, Parent = dialog })

        Create("UIPadding", {
            PaddingTop    = UDim.new(0, 20),
            PaddingBottom = UDim.new(0, 20),
            PaddingLeft   = UDim.new(0, 20),
            PaddingRight  = UDim.new(0, 20),
            Parent        = dialog,
        })

        local innerList = Create("Frame", {
            Size         = UDim2.new(1, 0, 0, 0),
            AutomaticSize = Enum.AutomaticSize.Y,
            BackgroundTransparency = 1,
            ZIndex       = 52,
            Parent       = dialog,
        })
        Create("UIListLayout", {
            FillDirection     = Enum.FillDirection.Vertical,
            Padding           = UDim.new(0, 10),
            SortOrder         = Enum.SortOrder.LayoutOrder,
            Parent            = innerList,
        })

        Create("TextLabel", {
            Text             = opts.Title or "Dialog",
            Font             = Enum.Font.GothamBold,
            TextSize         = 18,
            TextColor3       = theme.Text,
            TextXAlignment   = Enum.TextXAlignment.Left,
            Size             = UDim2.new(1, 0, 0, 24),
            BackgroundTransparency = 1,
            ZIndex           = 53,
            Parent           = innerList,
        })

        Create("TextLabel", {
            Text             = opts.Content or "",
            Font             = Enum.Font.Gotham,
            TextSize         = 13,
            TextColor3       = theme.TextMuted,
            TextXAlignment   = Enum.TextXAlignment.Left,
            TextWrapped      = true,
            Size             = UDim2.new(1, 0, 0, 0),
            AutomaticSize    = Enum.AutomaticSize.Y,
            BackgroundTransparency = 1,
            ZIndex           = 53,
            Parent           = innerList,
        })

        local btnRow = Create("Frame", {
            Size             = UDim2.new(1, 0, 0, 36),
            BackgroundTransparency = 1,
            ZIndex           = 53,
            Parent           = innerList,
        })
        Create("UIListLayout", {
            FillDirection    = Enum.FillDirection.Horizontal,
            HorizontalAlignment = Enum.HorizontalAlignment.Right,
            Padding          = UDim.new(0, 8),
            Parent           = btnRow,
        })

        local function Close()
            Tween(dialog,  { BackgroundTransparency = 1, Size = UDim2.new(0, 360, 0, 0) }, 0.2)
            Tween(overlay, { BackgroundTransparency = 1 }, 0.2)
            task.delay(0.25, function()
                dialog:Destroy()
                overlay:Destroy()
            end)
        end

        for _, btn in ipairs(opts.Buttons or {{ Name = "OK" }}) do
            local b = Create("TextButton", {
                Text             = btn.Name or "OK",
                Font             = Enum.Font.GothamBold,
                TextSize         = 13,
                TextColor3       = Color3.fromRGB(255, 255, 255),
                Size             = UDim2.new(0, 90, 0, 36),
                BackgroundColor3 = btn.Accent and theme.Accent or theme.SurfaceAlt,
                ZIndex           = 54,
                Parent           = btnRow,
            })
            Create("UICorner", { CornerRadius = UDim.new(0, 8), Parent = b })

            b.MouseButton1Click:Connect(function()
                if btn.Callback then task.spawn(btn.Callback) end
                Close()
            end)
        end

        return dialog
    end

    table.insert(NebulaUI._windows, Window)
    return Window
end

-- ─────────────────────────────────────────────────────────────
-- Config Save / Load
-- ─────────────────────────────────────────────────────────────

function NebulaUI:SaveConfig(name)
    local ok = pcall(function()
        MakeFolder("NebulaUI")
        MakeFolder(NebulaUI._configPath)
        local data = HttpService:JSONEncode(NebulaUI.Flags)
        WriteFile(NebulaUI._configPath .. (name or "default") .. ".json", data)
    end)
    if ok then
        NebulaUI:Notify({ Title = "Config Saved", Content = "Saved as '" .. (name or "default") .. "'", Duration = 3 })
    end
end

function NebulaUI:LoadConfig(name)
    local ok, err = pcall(function()
        local path = NebulaUI._configPath .. (name or "default") .. ".json"
        if not IsFile(path) then
            NebulaUI:Notify({ Title = "Config Not Found", Content = "No config named '" .. (name or "default") .. "'", Duration = 3 })
            return
        end
        local data = HttpService:JSONDecode(ReadFile(path))
        for k, v in pairs(data) do
            NebulaUI.Flags[k] = v
        end
        NebulaUI:Notify({ Title = "Config Loaded", Content = "Loaded '" .. (name or "default") .. "'", Duration = 3 })
    end)
    if not ok then
        NebulaUI:Notify({ Title = "Config Error", Content = tostring(err), Duration = 4 })
    end
end

-- ─────────────────────────────────────────────────────────────
-- Theme Manager
-- ─────────────────────────────────────────────────────────────

function NebulaUI:RegisterTheme(name, themeTable)
    Themes[name] = themeTable
end

function NebulaUI:GetThemes()
    local names = {}
    for k in pairs(Themes) do table.insert(names, k) end
    return names
end

-- ─────────────────────────────────────────────────────────────
-- Destroy
-- ─────────────────────────────────────────────────────────────

function NebulaUI:Destroy()
    ScreenGui:Destroy()
end

-- ─────────────────────────────────────────────────────────────
-- Init Notify
-- ─────────────────────────────────────────────────────────────

task.delay(0.5, function()
    if not rawget(NebulaUI, "_noInitNotify") then
        NebulaUI:Notify({
            Title   = "NebulaUI v" .. NebulaUI.Version,
            Content = "Library loaded — executor: " .. GetExecutor(),
            Duration = 4,
        })
    end
end)

return NebulaUI
