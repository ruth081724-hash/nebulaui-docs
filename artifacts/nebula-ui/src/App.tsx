import { Layout } from "@/components/Layout";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";

import Introduction from "@/pages/docs/Introduction";
import Installation from "@/pages/docs/Installation";
import Configuration from "@/pages/docs/Configuration";

import ComponentsOverview from "@/pages/components/Overview";
import ButtonDocs from "@/pages/components/Button";
import ToggleDocs from "@/pages/components/Toggle";
import SliderDocs from "@/pages/components/Slider";
import DropdownDocs from "@/pages/components/Dropdown";
import InputDocs from "@/pages/components/Input";
import ColorPickerDocs from "@/pages/components/ColorPicker";
import KeybindDocs from "@/pages/components/Keybind";
import NotificationDocs from "@/pages/components/Notification";
import DialogDocs from "@/pages/components/Dialog";

import ApiReference from "@/pages/docs/Api";
import Themes from "@/pages/docs/Themes";
import Examples from "@/pages/docs/Examples";
import Changelog from "@/pages/docs/Changelog";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/docs" component={Introduction} />
        <Route path="/docs/installation" component={Installation} />
        <Route path="/docs/configuration" component={Configuration} />
        
        <Route path="/components" component={ComponentsOverview} />
        <Route path="/components/button" component={ButtonDocs} />
        <Route path="/components/toggle" component={ToggleDocs} />
        <Route path="/components/slider" component={SliderDocs} />
        <Route path="/components/dropdown" component={DropdownDocs} />
        <Route path="/components/input" component={InputDocs} />
        <Route path="/components/colorpicker" component={ColorPickerDocs} />
        <Route path="/components/keybind" component={KeybindDocs} />
        <Route path="/components/notification" component={NotificationDocs} />
        <Route path="/components/dialog" component={DialogDocs} />
        
        <Route path="/api" component={ApiReference} />
        <Route path="/themes" component={Themes} />
        <Route path="/examples" component={Examples} />
        <Route path="/changelog" component={Changelog} />
        
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
