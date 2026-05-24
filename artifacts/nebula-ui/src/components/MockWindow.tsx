import { motion } from "framer-motion";
import { ReactNode, useState } from "react";
import { Search, Settings, Home, User, Bell, ChevronDown } from "lucide-react";

interface MockWindowProps {
  title?: string;
  subtitle?: string;
  theme?: "Dark" | "Purple Neon" | "Crimson" | "Aqua";
  children?: ReactNode;
}

const themeColors = {
  "Dark": { bg: "bg-[#0d0f14]", border: "border-white/10", accent: "text-violet-500", accentBg: "bg-violet-500", glow: "shadow-violet-500/20" },
  "Purple Neon": { bg: "bg-[#08050f]", border: "border-purple-500/30", accent: "text-purple-400", accentBg: "bg-purple-500", glow: "shadow-purple-500/40" },
  "Crimson": { bg: "bg-[#0f0508]", border: "border-red-500/30", accent: "text-red-500", accentBg: "bg-red-600", glow: "shadow-red-500/30" },
  "Aqua": { bg: "bg-[#030f14]", border: "border-cyan-500/30", accent: "text-cyan-400", accentBg: "bg-cyan-500", glow: "shadow-cyan-500/30" },
};

export function MockWindow({ title = "Nebula Hub", subtitle = "v1.2.0", theme = "Dark", children }: MockWindowProps) {
  const colors = themeColors[theme];
  const [activeTab, setActiveTab] = useState("Home");

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`relative flex h-[500px] w-full max-w-3xl overflow-hidden rounded-xl border ${colors.border} ${colors.bg} shadow-2xl ${colors.glow}`}
    >
      {/* Sidebar */}
      <div className="flex w-48 flex-col border-r border-white/5 bg-white/5 backdrop-blur-md">
        <div className="p-4">
          <h2 className="font-bold text-white">{title}</h2>
          <p className="text-xs text-white/50">{subtitle}</p>
        </div>
        
        <div className="mx-2 mb-4 relative">
          <Search className="absolute left-2 top-2 h-4 w-4 text-white/40" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-full rounded-md border border-white/10 bg-black/20 py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-white/20"
            disabled
          />
        </div>

        <div className="flex-1 space-y-1 px-2">
          {[
            { name: "Home", icon: Home },
            { name: "Settings", icon: Settings },
            { name: "Profile", icon: User },
            { name: "Notifications", icon: Bell },
          ].map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors ${
                activeTab === tab.name 
                  ? `${colors.accentBg} text-white shadow-lg ${colors.glow}` 
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.name}
            </button>
          ))}
        </div>
        
        <div className="p-4 text-center text-[10px] text-white/30">
          Powered by NebulaUI
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top Header */}
        <div className="flex h-12 items-center justify-between border-b border-white/5 px-6">
          <h3 className="font-medium text-white">{activeTab}</h3>
          <div className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${colors.accentBg} animate-pulse`}></div>
            <span className="text-xs text-white/50">Status: Undetected</span>
          </div>
        </div>

        {/* Content Scroll Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          {children ? children : (
            <div className="space-y-6">
              {/* Default Mock Content */}
              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 p-4 transition-colors hover:bg-white/10">
                  <div>
                    <h4 className="text-sm font-medium text-white">Auto Farm</h4>
                    <p className="text-xs text-white/50">Automatically farms the current zone</p>
                  </div>
                  <div className={`flex h-6 w-10 items-center rounded-full bg-black/40 p-1 transition-colors cursor-pointer`}>
                    <div className="h-4 w-4 rounded-full bg-white/50 transition-transform"></div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex flex-col gap-3 rounded-lg border border-white/5 bg-white/5 p-4">
                  <div>
                    <h4 className="text-sm font-medium text-white">WalkSpeed</h4>
                    <p className="text-xs text-white/50">Set your walk speed</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-1.5 flex-1 rounded-full bg-black/40 overflow-hidden relative cursor-pointer">
                      <div className={`absolute left-0 top-0 h-full w-1/3 ${colors.accentBg}`}></div>
                    </div>
                    <span className="text-xs font-mono text-white/70">16</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 p-4 transition-colors hover:bg-white/10">
                  <div>
                    <h4 className="text-sm font-medium text-white">ESP Boxes</h4>
                    <p className="text-xs text-white/50">Draw boxes around players</p>
                  </div>
                  <div className={`flex h-6 w-10 items-center rounded-full ${colors.accentBg} p-1 transition-colors cursor-pointer justify-end shadow-md`}>
                    <div className="h-4 w-4 rounded-full bg-white transition-transform"></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
