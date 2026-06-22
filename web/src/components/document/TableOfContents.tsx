import type { TocItem } from "../../services/apiClient";

function TocBranch({ items, activeId, onSelect }: { items: TocItem[]; activeId?: string; onSelect: (id: string) => void }) {
  return (
    <ul className="toc-list">
      {items.map((item) => (
        <li key={item.id}>
          <button className={activeId === item.id ? "active" : ""} type="button" onClick={() => onSelect(item.id)}>
            {item.title}
          </button>
          {item.children.length > 0 ? <TocBranch items={item.children} activeId={activeId} onSelect={onSelect} /> : null}
        </li>
      ))}
    </ul>
  );
}

export function TableOfContents({ items, activeId, onSelect }: { items: TocItem[]; activeId?: string; onSelect: (id: string) => void }) {
  return (
    <nav className="toc" aria-label="文档目录">
      <div className="toc-label">目录</div>
      <TocBranch items={items} activeId={activeId} onSelect={onSelect} />
    </nav>
  );
}
