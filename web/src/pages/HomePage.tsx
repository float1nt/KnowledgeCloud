import { BookOpen, BriefcaseBusiness, GraduationCap, Lightbulb, Library } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SearchBar } from "../components/search/SearchBar";

const modules = [
  { to: "/papers", label: "论文整理", icon: BookOpen, tone: "sage" },
  { to: "/work-summaries", label: "工作总结", icon: BriefcaseBusiness, tone: "blue" },
  { to: "/tips", label: "技巧归纳", icon: Lightbulb, tone: "gold" },
  { to: "/courses", label: "课程归纳", icon: GraduationCap, tone: "rose" }
];

export function HomePage() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  return (
    <main className="home-page">
      <section className="home-core">
        <div className="home-brand" aria-hidden="true"><Library size={24} /><span>KNOWLEDGE CLOUD</span></div>
        <h1>KnowledgeCloud</h1>
        <SearchBar value={query} onChange={setQuery} scope="global" placeholder="搜索论文、总结、技巧或课程" onSubmit={(value) => navigate(`/search?q=${encodeURIComponent(value)}`)} />
        <nav className="module-grid" aria-label="知识模块">
          {modules.map(({ to, label, icon: Icon, tone }) => (
            <Link className="module-entry" to={to} key={to}>
              <span className={`module-icon ${tone}`}><Icon aria-hidden="true" size={21} strokeWidth={1.7} /></span>
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      </section>
    </main>
  );
}
