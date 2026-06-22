# KnowledgeCloud

KnowledgeCloud 是一个本地优先的个人知识归纳产品，用于管理论文整理、工作总结、技巧归纳和课程归纳等内容。

## v0.1

当前版本已经实现本地只读知识闭环：

1. 极简首页和四个知识模块。
2. 首页全局搜索与模块内标题、关键词搜索。
3. HTML 文档卡片、独立阅读页、本地配图和目录跳转。
4. Markdown 技巧卡片和详情页。
5. Express 四层后端、JSON Repository、统一 API 响应和语义日志。

## 本地运行

环境要求：Node.js 20 或更高版本。

安装依赖：

```bash
npm install
```

分别启动后端和前端：

```bash
npm run dev --workspace server
npm run dev --workspace web
```

访问地址：

```text
前端: http://127.0.0.1:5173
后端: http://127.0.0.1:3001
```

运行验证：

```bash
npm test
npm run typecheck
npm run build
```

## 文档

- [初版设计文档](docs/initial-design.md)
- [v0.1 实施计划](docs/superpowers/plans/2026-06-22-v0.1-implementation.md)

## 内容添加规范

本项目主要管理两类内容：

1. HTML 文档：用于论文整理、工作总结、课程归纳。
2. 技巧卡片：用于技巧归纳。

后续让 AI 生成内容时，请优先把本 README 的规范作为提示词的一部分，确保生成结果和 KnowledgeCloud 的产品风格一致。

## HTML 文档添加规范

### 适用模块

HTML 文档适用于以下模块：

```text
storage/papers/documents/           论文整理
storage/work-summaries/documents/   工作总结
storage/courses/documents/          课程归纳
```

每新增一篇 HTML 文档，都要单独创建一个文档包目录。该文档需要的专用图片、图表、截图和附件都放在这个目录里。

推荐结构：

```text
storage/papers/documents/paper-001/
  index.html
  assets/
    architecture.png
    attention-map.png
    experiment-table.png
```

每新增一个文档包，都需要同步更新对应模块的 `metadata.json`。

```text
storage/papers/metadata.json
storage/work-summaries/metadata.json
storage/courses/metadata.json
```

### Metadata 示例

```json
[
  {
    "id": "paper-001",
    "title": "Attention Is All You Need",
    "summary": "Transformer 架构论文整理",
    "keywords": ["Transformer", "Attention", "NLP"],
    "authors": ["Ashish Vaswani"],
    "source": "arXiv",
    "htmlPath": "storage/papers/documents/paper-001/index.html",
    "assetDir": "storage/papers/documents/paper-001/assets",
    "createdAt": "2026-06-22T10:00:00+08:00",
    "updatedAt": "2026-06-22T10:00:00+08:00"
  }
]
```

字段要求：

1. `id` 必须唯一，建议使用模块前缀，例如 `paper-001`、`work-001`、`course-001`。
2. `title` 使用清晰标题，不要写成“总结一”这类弱语义名称。
3. `summary` 用一到两句话概括内容。
4. `keywords` 用于后续检索，建议 3 到 8 个。
5. `htmlPath` 必须指向文档包里的 `index.html`。
6. `assetDir` 指向当前文档包的 `assets` 目录。
7. `createdAt` 和 `updatedAt` 使用 ISO 时间格式。

### 图片和资源引用规范

每篇 HTML 文档使用独立文档包管理资源：

1. 该文档专用图片放在当前文档包的 `assets/` 目录。
2. HTML 中使用相对路径引用图片，例如 `./assets/architecture.png`。
3. 文档包可以整体移动、复制、归档，内部图片引用不应失效。
4. 只有通用主题 CSS、通用图标、通用组件素材可以从固定的 `/content/shared/...` 路径引用。
5. 不建议引用远程图片链接。
6. 每张图片必须写有语义的 `alt`。

推荐图片写法：

```html
<figure class="knowledge-figure">
  <img
    class="knowledge-image"
    src="./assets/architecture.png"
    alt="Transformer 模型结构图"
  />
  <figcaption>Transformer 模型结构示意图</figcaption>
</figure>
```

### HTML 视觉风格

所有 HTML 文件必须和产品主界面保持一致的淡奶油、高级、安静阅读风格。

推荐颜色：

```text
页面背景: #F7F1E8
正文纸张: #FFFDF8
主标题: #2F2A24
二级标题: #5E4B32
正文文本: #3A342D
辅助文本: #7B7165
细边框: #E6DCCB
标签背景: #EFE4D3
标签文字: #6F5838
引用背景: #F3EBDC
代码背景: #27231F
代码文字: #F8F1E7
强调色: #8B6F47
```

排版要求：

1. 内容最大宽度建议 `880px`。
2. 正文字号建议 `15px` 或 `16px`。
3. 正文行高建议 `1.7` 到 `1.8`。
4. 标题字重建议 `650` 到 `750`。
5. 卡片、代码块、标签圆角不要超过 `8px`。
6. 不使用高饱和荧光色、大面积深色背景、强渐变或厚重阴影。

### HTML 结构规范

每个 HTML 文件必须是完整独立文档，包含 `doctype`、`head`、`body` 和基础样式。

推荐结构：

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>文档标题</title>
    <style>
      body {
        margin: 0;
        background: #f7f1e8;
        color: #3a342d;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        line-height: 1.75;
      }

      .knowledge-document {
        max-width: 880px;
        margin: 0 auto;
        padding: 36px 32px 56px;
        background: #fffdf8;
      }

      .document-title {
        margin: 0 0 12px;
        color: #2f2a24;
        font-size: 32px;
        line-height: 1.2;
        font-weight: 720;
      }

      .document-summary {
        margin: 0 0 20px;
        color: #6f665c;
        font-size: 16px;
      }

      .document-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 16px 0 28px;
      }

      .tag {
        border: 1px solid #e6dccb;
        background: #efe4d3;
        color: #6f5838;
        border-radius: 8px;
        padding: 4px 8px;
        font-size: 12px;
      }

      h2 {
        margin-top: 34px;
        color: #5e4b32;
        font-size: 23px;
        line-height: 1.35;
      }

      h3 {
        margin-top: 24px;
        color: #5e4b32;
        font-size: 18px;
      }

      blockquote {
        margin: 20px 0;
        padding: 14px 18px;
        border-left: 3px solid #8b6f47;
        background: #f3ebdc;
        color: #3a342d;
      }

      pre {
        overflow: auto;
        border-radius: 8px;
        padding: 16px;
        background: #27231f;
        color: #f8f1e7;
      }

      table {
        width: 100%;
        border-collapse: collapse;
        margin: 20px 0;
      }

      th,
      td {
        border-bottom: 1px solid #e6dccb;
        padding: 10px 12px;
        text-align: left;
      }

      th {
        background: #efe4d3;
        color: #5e4b32;
      }

      .knowledge-figure {
        margin: 28px 0;
      }

      .knowledge-image {
        display: block;
        width: 100%;
        max-width: 760px;
        margin: 0 auto;
        border: 1px solid #e6dccb;
        border-radius: 8px;
        background: #fffdf8;
      }

      figcaption {
        margin-top: 10px;
        color: #7b7165;
        font-size: 13px;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <article class="knowledge-document">
      <header class="document-header">
        <div class="document-kicker">论文整理 / 工作总结 / 课程归纳</div>
        <h1 class="document-title">文档标题</h1>
        <p class="document-summary">用一到两句话概括本文内容。</p>
        <div class="document-tags">
          <span class="tag">关键词</span>
          <span class="tag">方法</span>
        </div>
      </header>

      <main class="document-content">
        <section>
          <h2 id="core-idea">核心观点</h2>
          <p>正文内容。</p>

          <h3 id="detail-point">细分观点</h3>
          <p>正文内容。</p>
        </section>
      </main>
    </article>
  </body>
</html>
```

### HTML 目录规范

查看 HTML 时，KnowledgeCloud 会根据标题结构生成目录。因此 AI 生成 HTML 时必须遵守以下规则：

1. 每篇文档只能有一个 `h1`，用于文档标题。
2. `h2` 表示一级章节，会成为目录主项。
3. `h3` 表示二级章节，会成为目录子项。
4. `h4` 只在内容复杂时使用，不建议超过三级目录。
5. 每个 `h2`、`h3`、`h4` 都建议带稳定、可读的 `id`。
6. `id` 使用英文、小写、短横线连接，例如 `core-idea`。
7. 不要跳级使用标题，例如从 `h2` 直接跳到 `h4`。

示例：

```html
<h2 id="research-question">研究问题</h2>
<h3 id="background-and-gap">背景与空白</h3>
<h2 id="method">方法</h2>
<h3 id="model-architecture">模型结构</h3>
<h2 id="conclusion">结论</h2>
```

### 不同模块的内容重点

论文整理建议包含：

1. 论文基本信息。
2. 研究问题。
3. 核心方法。
4. 模型或系统结构。
5. 实验结果。
6. 关键结论。
7. 可复用观点。
8. 局限性。

工作总结建议包含：

1. 时间范围。
2. 背景和目标。
3. 完成事项。
4. 关键数据或结果。
5. 问题复盘。
6. 经验沉淀。
7. 后续行动。

课程归纳建议包含：

1. 课程和章节信息。
2. 核心概念。
3. 关键定义。
4. 推导或例题。
5. 易错点。
6. 复习提示。
7. 延伸阅读。

## 技巧卡片添加规范

技巧卡片存放在：

```text
storage/tips/cards.json
```

推荐 JSON 结构：

```json
[
  {
    "id": "tip-001",
    "title": "用请求耗时拆分定位慢接口",
    "summary": "通过拆分接口总耗时、数据库耗时和外部依赖耗时，快速定位性能瓶颈。",
    "contentFormat": "markdown",
    "content": "## 操作步骤\n\n先记录接口总耗时，再逐层拆分 controller、service、model 的耗时。",
    "tags": ["性能优化", "后端", "日志"],
    "scenario": "接口响应变慢但原因不明确时使用",
    "difficulty": "beginner",
    "steps": [
      "记录接口总耗时。",
      "拆分 controller、service、model 各层耗时。",
      "检查数据库查询和外部依赖调用。",
      "根据耗时最高的环节继续细分。"
    ],
    "notes": [
      "不要只看平均耗时，也要看 P95 和 P99。",
      "日志中要带 requestId，方便串联一次请求。"
    ],
    "example": "GET /api/documents/papers 的总耗时为 900ms，其中 metadata 读取耗时 820ms，应优先检查文件读取和 JSON 解析。",
    "createdAt": "2026-06-22T10:00:00+08:00",
    "updatedAt": "2026-06-22T10:00:00+08:00"
  }
]
```

字段要求：

1. `id` 必须唯一，建议使用 `tip-001` 这种格式。
2. `title` 使用可行动的短句，不要写“技巧一”。
3. `summary` 用一到两句话说明解决什么问题。
4. `contentFormat` 初版固定使用 `markdown`。
5. `content` 使用 Markdown 写核心说明，不嵌入原始 HTML。
6. `tags` 用于检索，建议 2 到 6 个。
7. `scenario` 说明什么时候使用。
8. `difficulty` 建议使用 `beginner`、`intermediate`、`advanced`。
9. `steps` 写成可执行步骤。
10. `notes` 写注意事项或易错点。
11. `example` 能给实际例子时优先填写。

### 技巧卡片风格

技巧卡片应保持清爽、克制、精致：

1. 标题短而明确。
2. 摘要不要超过两句话。
3. 标签使用低饱和颜色，不使用高亮荧光色。
4. 内容优先使用步骤、注意事项、示例三个部分。
5. 代码或命令片段使用深色代码块，但不要让整张卡片变成深色。

## AI 生成内容提示词模板

生成 HTML 文档时，可以把下面这段交给 AI：

```text
请根据 KnowledgeCloud 的内容规范生成一个完整独立的 HTML 文件。
要求：
1. 使用淡奶油、高级、安静阅读风格。
2. 页面背景使用 #F7F1E8，正文纸张使用 #FFFDF8。
3. 只能有一个 h1。
4. 使用 h2/h3/h4 组织章节目录，每个 h2/h3/h4 都带英文小写短横线 id。
5. 内容最大宽度约 880px，正文行高约 1.75。
6. 标签、引用块、表格、代码块必须使用统一 KnowledgeCloud 风格。
7. 如果需要图片，图片放在当前文档包的 assets 目录，并在 HTML 中用 ./assets/xxx.png 引用。
8. 图片必须写 alt 和 figcaption。
9. 禁止使用 JavaScript、form、嵌套 iframe、弹窗、自动刷新和自动跳转。
10. 不要使用外部 CDN、远程字体、远程图片、强渐变或大面积深色背景。
11. 输出完整 HTML，不要只输出 body 片段。
```

生成技巧卡片时，可以把下面这段交给 AI：

```text
请根据 KnowledgeCloud 的技巧卡片规范生成 JSON 对象。
要求：
1. 字段包含 id、title、summary、contentFormat、content、tags、scenario、difficulty、steps、notes、example、createdAt、updatedAt。
2. title 使用可行动短句。
3. summary 不超过两句话。
4. tags 为 2 到 6 个。
5. difficulty 只能是 beginner、intermediate、advanced。
6. steps 必须是可执行步骤数组。
7. notes 必须是注意事项数组。
8. contentFormat 固定为 markdown，content 使用 Markdown 且不嵌入原始 HTML。
9. 输出合法 JSON，不要添加注释。
```

## 添加内容前检查清单

添加 HTML 前确认：

1. 已为文档创建独立文档包目录。
2. HTML 文件命名为 `index.html`。
3. 专用图片和附件已放入当前文档包的 `assets/` 目录。
4. HTML 内部图片使用 `./assets/xxx` 相对路径。
5. 对应 `metadata.json` 已新增记录。
6. `htmlPath` 路径正确。
7. HTML 是完整文档。
8. HTML 只有一个 `h1`。
9. `h2/h3/h4` 层级清晰，并带稳定 `id`。
10. 页面颜色和组件风格符合 KnowledgeCloud 主题。

添加技巧卡片前确认：

1. 卡片已写入 `storage/tips/cards.json`。
2. `id` 没有重复。
3. `title`、`summary`、`tags`、`scenario` 都已填写。
4. `difficulty` 使用规定枚举值。
5. `steps`、`notes`、`example` 足够具体。
