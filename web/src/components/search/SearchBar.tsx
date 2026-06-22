import { Search } from "lucide-react";
import type { FormEvent } from "react";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  scope: "global" | "module";
  placeholder?: string;
};

export function SearchBar({ value, onChange, onSubmit, scope, placeholder }: SearchBarProps) {
  function submit(event: FormEvent) {
    event.preventDefault();
    onSubmit?.(value.trim());
  }

  return (
    <form className="search-bar" role="search" onSubmit={submit}>
      <Search aria-hidden="true" size={19} strokeWidth={1.8} />
      <input
        type="search"
        aria-label={scope === "global" ? "全局搜索" : "当前模块搜索"}
        className="search-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder ?? "搜索标题或关键词"}
      />
    </form>
  );
}
