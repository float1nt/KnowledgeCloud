import * as cheerio from "cheerio";

export type TocItem = {
  id: string;
  title: string;
  level: number;
  children: TocItem[];
};

function slugify(title: string, index: number) {
  const slug = title
    .normalize("NFKD")
    .toLocaleLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  return slug || `section-${index + 1}`;
}

export class HtmlTocService {
  process(html: string): { html: string; toc: TocItem[] } {
    const $ = cheerio.load(html);
    const flat: TocItem[] = [];
    const usedIds = new Set<string>();

    $("h2, h3, h4").each((index, element) => {
      const title = $(element).text().trim();
      let id = $(element).attr("id")?.trim() || slugify(title, index);
      const base = id;
      let suffix = 2;
      while (usedIds.has(id)) id = `${base}-${suffix++}`;
      usedIds.add(id);
      $(element).attr("id", id);
      flat.push({ id, title, level: Number(element.tagName.slice(1)), children: [] });
    });

    const roots: TocItem[] = [];
    const stack: TocItem[] = [];
    for (const item of flat) {
      while (stack.length > 0 && stack.at(-1)!.level >= item.level) stack.pop();
      if (stack.length === 0) roots.push(item);
      else stack.at(-1)!.children.push(item);
      stack.push(item);
    }

    return { html: $.html(), toc: roots };
  }
}
