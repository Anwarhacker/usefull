"use client";

import {
  Key,
  FolderOpen,
  Terminal,
  FileText,
  BarChart3,
  Globe,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Sidebar = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "keyvalues", label: "Key-Value Store", icon: Key },
    { id: "projects", label: "Projects", icon: FolderOpen },
    { id: "websites", label: "Websites", icon: Globe },
    { id: "commands", label: "Commands", icon: Terminal },
    { id: "notes", label: "Notes", icon: FileText },
  ];

  return (
    <div className="hidden md:flex md:flex-col w-56 lg:w-64 xl:w-72 glass p-4 lg:p-6 border-r border-border/20">
      <div className="flex items-center justify-between mb-6 lg:mb-8">
        <h1 className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          DevTools
        </h1>
        <ThemeToggle />
      </div>
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center space-x-3 px-3 lg:px-4 py-3 rounded-xl transition-all duration-200 text-sm lg:text-base font-medium ${
                activeSection === item.id
                  ? "bg-gradient-to-r from-primary to-primary-hover text-white shadow-lg"
                  : "text-foreground-secondary hover:bg-surface-hover hover:text-foreground hover:translate-x-1"
              }`}
            >
              <Icon size={18} className="flex-shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
