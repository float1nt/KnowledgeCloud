import { BookOpen, BriefcaseBusiness, GraduationCap, Lightbulb, Library } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const navigation = [
  { to: "/papers", label: "论文整理", icon: BookOpen },
  { to: "/work-summaries", label: "工作总结", icon: BriefcaseBusiness },
  { to: "/tips", label: "技巧归纳", icon: Lightbulb },
  { to: "/courses", label: "课程归纳", icon: GraduationCap }
];

export function AppShell() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink className="brand-link" to="/" aria-label="返回首页">
          <Library aria-hidden="true" size={22} />
          <span>KnowledgeCloud</span>
        </NavLink>
        <nav className="sidebar-nav" aria-label="知识模块">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`} to={to} key={to}>
              <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
}
