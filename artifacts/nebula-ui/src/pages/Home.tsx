import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MockWindow } from "@/components/MockWindow";
import { ChevronRight, Code2, Zap, Palette, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
        
        {/* Animated Particles/Stars could be added here */}
        
        <div className="container max-w-screen-xl relative z-10 mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl"
          >
            <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              v1.2.0 is now available
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Premium UI Library</span><br/> for Roblox Scripts
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              NebulaUI is a futuristic, high-performance UI framework for Lua developers. Build stunning interfaces with glassmorphism, fluid animations, and a rich component ecosystem.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/docs/installation">
                <Button size="lg" className="h-12 px-8 text-base bg-primary hover:bg-primary/90 text-primary-foreground">
                  Get Started <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base border-white/10 hover:bg-white/5" asChild>
                <a href="https://raw.githubusercontent.com/nebulaui/library/main/source.lua" target="_blank" rel="noreferrer">
                  <Code2 className="mr-2 h-4 w-4" /> View Source
                </a>
              </Button>
            </div>
          </motion.div>

          <div className="mt-20 mx-auto max-w-4xl perspective-[2000px]">
            <motion.div
              initial={{ opacity: 0, rotateX: 20, y: 40 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="drop-shadow-2xl"
            >
              <MockWindow />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card/50 border-t border-border/50">
        <div className="container max-w-screen-xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Engineered for Excellence</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to create interfaces that stand out from the crowd.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Blazing Fast",
                desc: "Optimized drawing library ensures zero lag even with hundreds of components."
              },
              {
                icon: Palette,
                title: "Themeable",
                desc: "4 built-in premium themes and a complete API to create your own color schemes."
              },
              {
                icon: Shield,
                title: "Undetected",
                desc: "Safely parented to CoreGui with protection against standard UI detection methods."
              }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-2xl border border-border bg-background hover:border-primary/50 transition-colors group">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="container max-w-screen-xl relative z-10 mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to upgrade your script?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join thousands of developers using NebulaUI to build the next generation of Roblox tools.
          </p>
          <Link href="/docs/installation">
            <Button size="lg" className="h-14 px-10 text-lg rounded-full bg-white text-black hover:bg-gray-200">
              Start Building Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
