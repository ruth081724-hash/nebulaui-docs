import { Link, useLocation } from "wouter";
import { ScrollArea } from "./ui/scroll-area";

const sidebarNav = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs" },
      { title: "Installation", href: "/docs/installation" },
      { title: "Configuration", href: "/docs/configuration" },
      { title: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Components",
    items: [
      { title: "Overview", href: "/components" },
      { title: "Button", href: "/components/button" },
      { title: "Toggle", href: "/components/toggle" },
      { title: "Slider", href: "/components/slider" },
      { title: "Dropdown", href: "/components/dropdown" },
      { title: "TextInput", href: "/components/input" },
      { title: "ColorPicker", href: "/components/colorpicker" },
      { title: "Keybind", href: "/components/keybind" },
      { title: "Notification", href: "/components/notification" },
      { title: "Dialog", href: "/components/dialog" },
    ],
  },
  {
    title: "Reference",
    items: [
      { title: "API Reference", href: "/api" },
      { title: "Themes", href: "/themes" },
      { title: "Examples", href: "/examples" },
    ],
  },
];

export function Sidebar({ mobile = false }: { mobile?: boolean }) {
  const [location] = useLocation();

  const content = (
    <div className="w-full">
      {sidebarNav.map((group, index) => (
        <div key={index} className="pb-8">
          <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold">
            {group.title}
          </h4>
          <div className="grid grid-flow-row auto-rows-max text-sm">
            {group.items.map((item, itemIndex) => (
              <Link
                key={itemIndex}
                href={item.href}
                className={`group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline ${
                  location === item.href
                    ? "font-medium text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  if (mobile) {
    return <ScrollArea className="h-full">{content}</ScrollArea>;
  }

  return (
    <aside className="fixed top-14 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 md:sticky md:block">
      <ScrollArea className="h-full py-6 pr-6 lg:py-8">
        {content}
      </ScrollArea>
    </aside>
  );
}
