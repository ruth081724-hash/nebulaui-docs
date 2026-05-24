import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Search } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";

const searchData = [
  { group: "Getting Started", items: [
    { title: "Introduction", href: "/docs" },
    { title: "Installation", href: "/docs/installation" },
    { title: "Configuration", href: "/docs/configuration" },
  ]},
  { group: "Components", items: [
    { title: "Button", href: "/components/button" },
    { title: "Toggle", href: "/components/toggle" },
    { title: "Slider", href: "/components/slider" },
    { title: "Dropdown", href: "/components/dropdown" },
    { title: "TextInput", href: "/components/input" },
    { title: "ColorPicker", href: "/components/colorpicker" },
    { title: "Keybind", href: "/components/keybind" },
    { title: "Notification", href: "/components/notification" },
    { title: "Dialog", href: "/components/dialog" },
  ]},
  { group: "Reference", items: [
    { title: "API Reference", href: "/api" },
    { title: "Themes", href: "/themes" },
    { title: "Examples", href: "/examples" },
    { title: "Changelog", href: "/changelog" },
  ]}
];

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <>
      <Button
        variant="outline"
        className="relative h-9 w-full justify-start rounded-[0.5rem] bg-background text-sm font-normal text-muted-foreground shadow-none sm:pr-12 md:w-40 lg:w-64"
        onClick={() => setOpen(true)}
      >
        <Search className="mr-2 h-4 w-4" />
        <span className="hidden lg:inline-flex">Search documentation...</span>
        <span className="inline-flex lg:hidden">Search...</span>
        <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-6 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {searchData.map((group) => (
            <CommandGroup key={group.group} heading={group.group}>
              {group.items.map((item) => (
                <CommandItem
                  key={item.href}
                  value={item.title}
                  onSelect={() => runCommand(() => setLocation(item.href))}
                >
                  {item.title}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}
