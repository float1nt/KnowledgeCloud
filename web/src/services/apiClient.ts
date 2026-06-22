export type DocumentModule = "papers" | "work-summaries" | "courses";
export type ModuleType = DocumentModule | "tips";

export type KnowledgeDocument = {
  id: string;
  title: string;
  summary: string;
  keywords: string[];
  status: "available" | "unavailable";
  updatedAt: string;
  contentUrl?: string;
};

export type KnowledgeCard = {
  id: string;
  title: string;
  summary: string;
  contentFormat: "markdown";
  content: string;
  tags: string[];
  scenario: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  updatedAt: string;
};

export type TocItem = {
  id: string;
  title: string;
  level: number;
  children: TocItem[];
};

export type SearchGroup = {
  module: ModuleType;
  total: number;
  items: Array<{
    id: string;
    title: string;
    keywords: string[];
    status: "available" | "unavailable";
    updatedAt: string;
  }>;
};

type ApiResponse<T> = { success: true; data: T };

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(path, { signal });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  const payload = (await response.json()) as ApiResponse<T>;
  return payload.data;
}

export const apiClient = {
  documents(module: DocumentModule, signal?: AbortSignal) {
    return get<KnowledgeDocument[]>(`/api/v1/documents/${module}`, signal);
  },
  document(module: DocumentModule, id: string, signal?: AbortSignal) {
    return get<KnowledgeDocument>(`/api/v1/documents/${module}/${id}`, signal);
  },
  toc(module: DocumentModule, id: string, signal?: AbortSignal) {
    return get<{ toc: TocItem[] }>(`/api/v1/documents/${module}/${id}/toc`, signal);
  },
  cards(signal?: AbortSignal) {
    return get<KnowledgeCard[]>("/api/v1/cards", signal);
  },
  card(id: string, signal?: AbortSignal) {
    return get<KnowledgeCard>(`/api/v1/cards/${id}`, signal);
  },
  search(query: string, scope: ModuleType | "all" = "all", signal?: AbortSignal) {
    const params = new URLSearchParams({ q: query, scope });
    return get<{ groups: SearchGroup[] }>(`/api/v1/search?${params}`, signal);
  }
};
