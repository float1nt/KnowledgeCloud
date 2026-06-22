import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { DocumentFrame } from "../components/document/DocumentFrame";
import { TableOfContents } from "../components/document/TableOfContents";
import { selectActiveHeading } from "../components/document/tocNavigation";
import { ErrorState, LoadingState } from "../components/ui/PageState";
import { apiClient, type DocumentModule, type KnowledgeDocument, type TocItem } from "../services/apiClient";

export function DocumentReaderPage() {
  const { module, id } = useParams();
  const typedModule = module as DocumentModule;
  const frameRef = useRef<HTMLIFrameElement>(null);
  const scrollCleanupRef = useRef<() => void>(() => undefined);
  const [document, setDocument] = useState<KnowledgeDocument>();
  const [toc, setToc] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>();
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    setState("loading");
    Promise.all([
      apiClient.document(typedModule, id, controller.signal),
      apiClient.toc(typedModule, id, controller.signal)
    ]).then(([detail, tocResult]) => {
      setDocument(detail);
      setToc(tocResult.toc);
      setActiveId(tocResult.toc[0]?.id);
      setState(detail.status === "available" ? "ready" : "error");
    }).catch((error: unknown) => {
      if ((error as Error).name !== "AbortError") setState("error");
    });
    return () => controller.abort();
  }, [typedModule, id, attempt]);

  useEffect(() => () => scrollCleanupRef.current(), []);

  function selectHeading(headingId: string) {
    const heading = frameRef.current?.contentDocument?.getElementById(headingId);
    heading?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(headingId);
  }

  function connectScrollTracking(frame: HTMLIFrameElement) {
    scrollCleanupRef.current();
    const frameWindow = frame.contentWindow;
    const frameDocument = frame.contentDocument;
    if (!frameWindow || !frameDocument) return;

    const update = () => {
      const positions = Array.from(frameDocument.querySelectorAll<HTMLElement>("h2[id], h3[id], h4[id]"))
        .map((heading) => ({ id: heading.id, top: heading.offsetTop }));
      setActiveId(selectActiveHeading(positions, frameWindow.scrollY));
    };
    frameWindow.addEventListener("scroll", update, { passive: true });
    update();
    scrollCleanupRef.current = () => frameWindow.removeEventListener("scroll", update);
  }

  return (
    <main className="reader-page page-enter">
      <header className="reader-header">
        <Link className="icon-link" to={`/${typedModule}`} aria-label="返回模块"><ArrowLeft aria-hidden="true" size={19} /></Link>
        <h1>{document?.title ?? "文档阅读"}</h1>
      </header>
      {state === "loading" ? <div className="reader-loading"><LoadingState /></div> : null}
      {state === "error" ? <ErrorState onRetry={() => setAttempt((value) => value + 1)} /> : null}
      {state === "ready" && document?.contentUrl ? (
        <div className="reader-layout">
          <DocumentFrame ref={frameRef} src={document.contentUrl} title={document.title} onReady={connectScrollTracking} />
          <TableOfContents items={toc} activeId={activeId} onSelect={selectHeading} />
        </div>
      ) : null}
    </main>
  );
}
