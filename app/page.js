"use client";

import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Key,
  FolderOpen,
  Terminal,
  FileText,
  BarChart3,
  Globe,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import KeyValueSection from "../components/KeyValueSection";
import ProjectsSection from "../components/ProjectsSection";
import CommandsSection from "../components/CommandsSection";
import NotesSection from "../components/NotesSection";
import WebsitesSection from "../components/WebsitesSection";
import StatisticsDashboard from "../components/StatisticsDashboard";
import ThemeToggle from "../components/ThemeToggle";

export default function Home() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "keyvalues", label: "Key-Value Store", icon: Key },
    { id: "projects", label: "Projects", icon: FolderOpen },
    { id: "websites", label: "Websites", icon: Globe },
    { id: "commands", label: "Commands", icon: Terminal },
    { id: "notes", label: "Notes", icon: FileText },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case "dashboard":
        return <StatisticsDashboard />;
      case "keyvalues":
        return <KeyValueSection />;
      case "projects":
        return <ProjectsSection />;
      case "websites":
        return <WebsitesSection />;
      case "commands":
        return <CommandsSection />;
      case "notes":
        return <NotesSection />;
      default:
        return <StatisticsDashboard />;
    }
  };

  // Close mobile menu when clicking outside or on navigation
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuOpen && !event.target.closest(".mobile-nav")) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background-secondary to-background-tertiary">
      {/* Modern Mobile Navigation */}
      <div className="md:hidden glass sticky top-0 z-40 border-b border-border/20">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            DevTools
          </h1>
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="touch-target text-foreground-secondary hover:text-foreground p-2 rounded-xl hover:bg-surface-hover transition-all duration-200 flex items-center justify-center focus-ring"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-border/20 mobile-nav">
            <nav className="px-4 py-3 space-y-1">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${
                      activeSection === item.id
                        ? "bg-gradient-to-r from-primary to-primary-hover text-white shadow-lg"
                        : "text-foreground-secondary hover:bg-surface-hover hover:text-foreground"
                    }`}
                    style={{
                      animationDelay: `${index * 50}ms`,
                      animation: mobileMenuOpen
                        ? "slideIn 0.3s ease-out forwards"
                        : "none",
                    }}
                  >
                    <Icon size={18} className="flex-shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Modern Desktop Layout */}
      <div className="hidden md:flex min-h-screen">
        <Sidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />
        <main className="flex-1 overflow-auto bg-gradient-to-br from-background via-background-secondary to-background-tertiary">
          <div className="min-h-screen">{renderSection()}</div>
        </main>
      </div>

      {/* Modern Mobile Layout */}
      <div className="md:hidden overflow-auto bg-gradient-to-br from-background via-background-secondary to-background-tertiary">
        {renderSection()}
      </div>
    </div>
  );
}
