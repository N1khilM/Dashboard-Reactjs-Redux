interface SidebarProps {
  activeSection: string;
  onSelect: (section: string) => void;
}

const sections = [
  { id: "feed", label: "Feed", icon: "🏠" },
  { id: "trending", label: "Trending", icon: "🔥" },
  { id: "favorites", label: "Favorites", icon: "⭐" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

export default function Sidebar({ activeSection, onSelect }: SidebarProps) {
  return (
    <aside className="hidden w-56 shrink-0 border-r border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 md:block">
      <div className="mb-6 px-2 text-lg font-bold text-brand-600">MyDash</div>
      <nav className="flex flex-col gap-1">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
              activeSection === s.id
                ? "bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-100"
                : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            }`}
          >
            <span>{s.icon}</span>
            {s.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
