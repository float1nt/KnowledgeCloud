import { forwardRef, useState } from "react";

export const DocumentFrame = forwardRef<HTMLIFrameElement, { src: string; title: string; onReady?: (frame: HTMLIFrameElement) => void }>(
  function DocumentFrame({ src, title, onReady }, ref) {
    const [loaded, setLoaded] = useState(false);
    return (
      <div className={`document-frame-wrap${loaded ? " loaded" : ""}`}>
        {!loaded ? <div className="reader-skeleton" aria-label="正在加载文档" /> : null}
        <iframe
          ref={ref}
          className="document-frame"
          src={src}
          title={title}
          sandbox="allow-same-origin"
          onLoad={(event) => {
            setLoaded(true);
            onReady?.(event.currentTarget);
          }}
        />
      </div>
    );
  }
);
