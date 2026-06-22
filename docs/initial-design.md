# KnowledgeCloud 初版设计文档

## 1. 产品定位

KnowledgeCloud 是一个面向个人本机部署的知识归纳产品，用于统一管理由 AI 整理后的 HTML 知识文件，以及以卡片形式沉淀的小技巧内容。

初版重点不是复杂协作、在线发布或数据库系统，而是提供一个高级、好看、易扩展的本地知识浏览与管理前端，并为后续检索、分类、标签、统计等能力预留结构。

## 2. 核心目标

1. 管理论文整理、工作总结、课程归纳三类 HTML 文件。
2. 以知识卡片形式管理技巧归纳内容。
3. 前端可以按模块查看内容列表，点击条目后切换到对应 HTML 或卡片详情。
4. 架构采用 routes、controllers、services、models 四层结构。
5. 全程采用面向对象编程，功能之间解耦，方便后续扩展。
6. 当前只考虑本机部署，内容文件存放在硬盘，暂不引入数据库。
7. 分版本提供有语义的运行日志、访问日志、错误日志和性能日志。
8. 前端风格以淡奶油色为主，呈现高级、清爽、有质感的知识管理体验。

## 3. 增量版本范围

### 3.1 版本原则

1. 每个版本都必须形成可以独立运行和验收的闭环。
2. 优先完成用户可感知的完整路径，不按“先写完全部后端、再写全部前端”拆分。
3. 后续版本在上一版本基础上增量扩展，不随意破坏 storage、metadata 和 API 合同。
4. 每个版本只实现该版本明确列出的功能，未列出的能力不提前加入。
5. 每个版本完成后必须通过对应验收标准，再进入下一版本。

### 3.2 v0.1 最小闭环版本

目标：在本机完成知识内容从硬盘到前端阅读的完整链路。

包含：

1. 简洁首页，只展示全局搜索框和四个模块入口。
2. 论文整理、工作总结、课程归纳模块的小卡片网格。
3. HTML 卡片只展示标题和最多 3 个关键词。
4. 点击卡片进入独立阅读页。
5. 阅读页通过同源 iframe 加载文档包的 `index.html` 和本地图片。
6. 阅读页展示 h2、h3、h4 目录，支持点击跳转和当前章节高亮。
7. 技巧卡片列表和 Markdown 详情页。
8. 首页基础全局搜索、按模块分组的基础结果页，以及模块内标题、标签、关键词 contains 搜索。
9. JSON Repository、四层架构和统一 API 响应。
10. 必要安全基线：路径限制、iframe sandbox、禁用脚本和远程资源。
11. 必要日志与 requestId：服务启动、API 请求、内容读取失败和未处理异常。
12. 基础淡奶油主题、加载状态、错误状态和短淡入过渡。

不包含：

1. 内容新增、编辑、删除界面。
2. 拖拽导入。
3. 模糊搜索、全文搜索和语义搜索。
4. 复杂筛选和自定义排序。
5. 缓存优化、完整性能面板和高级日志轮转。
6. 数据库、用户系统和云同步。

### 3.3 v0.2 搜索与体验版本

目标：提升内容数量增加后的查找效率和使用连续性。

包含：

1. 完善全局搜索结果页，增加命中数量、标签筛选和排序控制。
2. Fuse.js 模糊搜索和更合理的匹配评分。
3. 搜索词、滚动位置和模块状态恢复。
4. 响应式布局和移动端目录抽屉。
5. 页面过渡、骨架加载、iframe 超时与重试。
6. 键盘操作、焦点管理和减少动态效果支持。

### 3.4 v0.3 稳定性与观测版本

目标：让本地长期运行和内容规模增长仍保持稳定。

包含：

1. 启动完整性扫描和不可用文档状态。
2. HTML、SVG、图片和文档包完整安全校验。
3. metadata、TOC 和搜索索引缓存及失效机制。
4. ETag、Last-Modified 和静态资源缓存策略。
5. requestId 全链路关联、性能日志、慢请求阈值和日志轮转。
6. 优雅关闭、配置校验和损坏文件恢复策略。

### 3.5 v0.4 内容管理版本

目标：不再依赖手工修改 JSON 完成日常内容管理。

包含：

1. 文档包拖拽导入和导入预览。
2. 新增、编辑和删除 metadata。
3. 技巧卡片新增、编辑和删除。
4. metadata 原子写入、备份、冲突检测和单写锁。
5. 文档安全校验报告和错误修复提示。

### 3.6 后续版本

后续根据真实使用需求选择性增加：

1. SQLite 和全文检索。
2. 收藏、归档、阅读状态和内容关系。
3. 从 PDF、Markdown、网页生成规范 HTML。
4. AI 自动整理、语义搜索和本地向量库。
5. 知识图谱视图和导出知识合集。

多用户、登录鉴权、云同步和远程存储不属于当前本地个人项目的近期范围。

## 4. 推荐技术方案

### 4.1 后端方案

推荐使用 Node.js + Express + TypeScript。

理由：

1. 本地部署简单，前后端开发体验统一。
2. Express 天然适合 routes、controllers、services、models 四层结构。
3. TypeScript 可以强化面向对象设计、接口约束和后续维护体验。
4. 文件系统操作、JSON 元数据管理、静态 HTML 读取都比较轻量。

### 4.2 前端方案

推荐使用 React + TypeScript + Vite。

理由：

1. 适合构建单页知识管理应用。
2. 组件化能力强，方便做模块导航、列表、预览区、卡片墙等界面。
3. Vite 本地启动快，适合个人小项目。
4. 后续可以接入 shadcn/ui、Radix UI、lucide-react 等组件与图标库。

### 4.3 存储方案

初版使用本地硬盘文件 + JSON 元数据索引。

HTML 文件直接存放在本地目录中，系统通过对应模块的 metadata.json 记录标题、标签、摘要、文件路径、更新时间等信息。

这样可以避免过早引入数据库，同时让后续迁移到 SQLite、PostgreSQL 或向量数据库时有清晰的数据边界。

## 5. 目录结构设计

建议项目结构如下：

```text
KnowledgeCloud/
  README.md
  docs/
    initial-design.md
  server/
    src/
      app.ts
      routes/
        document.routes.ts
        content.routes.ts
        card.routes.ts
        search.routes.ts
        health.routes.ts
      controllers/
        DocumentController.ts
        ContentController.ts
        CardController.ts
        SearchController.ts
        HealthController.ts
      services/
        DocumentService.ts
        CardService.ts
        SearchService.ts
        FileStorageService.ts
        HtmlValidationService.ts
        CacheService.ts
        LogService.ts
      models/
        BaseModel.ts
        KnowledgeDocument.ts
        KnowledgeCard.ts
        ModuleType.ts
        repositories/
          DocumentRepository.ts
          CardRepository.ts
          JsonDocumentRepository.ts
          JsonCardRepository.ts
      middlewares/
        requestLogger.ts
        errorHandler.ts
        performanceMonitor.ts
        validateRequest.ts
      dtos/
        document.dto.ts
        card.dto.ts
        search.dto.ts
      errors/
        AppError.ts
        errorCodes.ts
      config/
        app.config.ts
        storage.config.ts
        logger.config.ts
      logs/
        app.log
        error.log
        performance.log
  web/
    src/
      main.tsx
      App.tsx
      routes/
        AppRouter.tsx
      pages/
        DashboardPage.tsx
        DocumentModulePage.tsx
        CardModulePage.tsx
        DocumentViewerPage.tsx
      components/
        layout/
          AppShell.tsx
          Sidebar.tsx
          Topbar.tsx
        document/
          DocumentCardGrid.tsx
          DocumentCard.tsx
          DocumentPreview.tsx
          DocumentMetaPanel.tsx
        card/
          KnowledgeCardGrid.tsx
          KnowledgeCardItem.tsx
          KnowledgeCardDetail.tsx
        search/
          SearchBar.tsx
        home/
          ModuleEntryGrid.tsx
        ui/
          Button.tsx
          Input.tsx
          Tag.tsx
          EmptyState.tsx
      styles/
        theme.css
        global.css
  storage/
    papers/
      metadata.json
      documents/
        paper-001/
          index.html
          assets/
    work-summaries/
      metadata.json
      documents/
        work-001/
          index.html
          assets/
    courses/
      metadata.json
      documents/
        course-001/
          index.html
          assets/
    tips/
      cards.json
  templates/
    html/
      knowledge-document.template.html
      knowledge-document.theme.css
    shared-assets/
```

## 6. 模块设计

### 6.1 论文整理

论文整理模块用于管理 AI 整理后的论文 HTML。

每篇论文对应一个独立文档包目录，目录内包含 `index.html` 和该文档专用图片、图表等资源。metadata.json 只记录文档包入口和结构化信息。

建议字段：

```json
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
```

### 6.2 工作总结

工作总结模块复用 HTML 文档管理能力。

建议字段：

```json
{
  "id": "work-001",
  "title": "2026 Q2 项目复盘",
  "summary": "第二季度主要项目、问题与经验总结",
  "keywords": ["复盘", "项目管理", "工程效率"],
  "htmlPath": "storage/work-summaries/documents/work-001/index.html",
  "assetDir": "storage/work-summaries/documents/work-001/assets",
  "createdAt": "2026-06-22T10:00:00+08:00",
  "updatedAt": "2026-06-22T10:00:00+08:00"
}
```

### 6.3 技巧归纳

技巧归纳模块采用知识卡片形式，不强制使用 HTML 文件。

建议字段：

```json
{
  "id": "tip-001",
  "title": "如何快速定位慢接口",
  "summary": "通过请求耗时、数据库耗时和外部依赖耗时拆分定位瓶颈",
  "contentFormat": "markdown",
  "content": "## 操作步骤\n\n1. 记录接口总耗时。\n2. 逐层拆分 controller、service、model 的耗时。",
  "tags": ["性能优化", "后端", "日志"],
  "scenario": "接口响应变慢时使用",
  "difficulty": "beginner",
  "createdAt": "2026-06-22T10:00:00+08:00",
  "updatedAt": "2026-06-22T10:00:00+08:00"
}
```

技巧卡片正文统一使用 Markdown，不直接存储任意 HTML。`contentFormat` 初版固定为 `markdown`，前端使用受控 Markdown 渲染器展示，并禁用原始 HTML 注入。

### 6.4 课程归纳

课程归纳模块复用 HTML 文档管理能力。

建议字段：

```json
{
  "id": "course-001",
  "title": "操作系统课程第一章",
  "summary": "进程、线程与操作系统基础概念",
  "keywords": ["操作系统", "进程", "线程"],
  "htmlPath": "storage/courses/documents/course-001/index.html",
  "assetDir": "storage/courses/documents/course-001/assets",
  "createdAt": "2026-06-22T10:00:00+08:00",
  "updatedAt": "2026-06-22T10:00:00+08:00"
}
```

## 7. 四层架构设计

### 7.1 Routes 层

Routes 层只负责定义接口路径和绑定 controller，不包含业务逻辑。

示例职责：

1. 定义 URL。
2. 绑定 HTTP 方法。
3. 将请求转交给 controller。

示例接口：

```text
GET /api/v1/documents/:module
GET /api/v1/documents/:module/:id
GET /api/v1/documents/:module/:id/toc
GET /content/:module/:id/
GET /content/:module/:id/assets/:file
GET /content/shared/:file
GET /api/v1/cards
GET /api/v1/cards/:id
GET /api/v1/search
GET /api/v1/health
```

### 7.2 Controllers 层

Controllers 层负责接收请求参数、校验基础参数、调用 service，并返回统一响应。

示例类：

```text
DocumentController
  - listDocuments(req, res)
  - getDocumentDetail(req, res)
  - getDocumentToc(req, res)

ContentController
  - serveDocument(req, res)
  - serveAsset(req, res)
  - serveSharedAsset(req, res)

CardController
  - listCards(req, res)
  - getCardDetail(req, res)

SearchController
  - search(req, res)
```

Controllers 不直接读取文件，也不直接处理 metadata.json。

### 7.3 Services 层

Services 层负责核心业务逻辑。

示例类：

```text
DocumentService
  - listByModule(moduleType)
  - getById(moduleType, id)
  - getContentUrl(moduleType, id)
  - getTableOfContents(moduleType, id)

CardService
  - listCards(filter)
  - getCardById(id)

SearchService
  - searchDocuments(query)
  - searchCards(query)
  - searchAll(query)

FileStorageService
  - readJson(path)
  - readText(path)
  - safeResolvePath(path)

HtmlTocService
  - extractHeadings(html)
  - ensureHeadingAnchors(html)
  - buildTocTree(headings)

HtmlValidationService
  - validateStructure(html)
  - validateSecurity(html)
  - validateAssets(documentPackage)

CacheService
  - get(key)
  - set(key, value, version)
  - invalidate(key)

LogService
  - info(eventName, payload)
  - warn(eventName, payload)
  - error(eventName, payload)
  - performance(eventName, payload)
```

Services 可以调用 models，也可以调用基础设施服务，例如日志和文件存储服务。

### 7.4 Models 层

Models 层负责定义数据结构和操作本地元数据。

虽然初版不使用数据库，但 models 层仍然存在。它的职责是屏蔽底层存储细节，让 services 不关心数据来自 JSON、SQLite 还是其他来源。

示例类：

```text
KnowledgeDocument
  - id
  - moduleType
  - title
  - summary
  - keywords
  - htmlPath
  - assetDir
  - createdAt
  - updatedAt

KnowledgeCard
  - id
  - title
  - summary
  - contentFormat
  - content
  - tags
  - scenario
  - difficulty
  - createdAt
  - updatedAt

DocumentRepository
  - findDocumentsByModule(moduleType)
  - findDocumentById(moduleType, id)

CardRepository
  - findCards()
  - findCardById(id)

JsonDocumentRepository implements DocumentRepository
JsonCardRepository implements CardRepository
```

后续如果引入数据库，只需要新增 SQLiteDocumentRepository 和 SQLiteCardRepository，并通过依赖注入替换实现，controllers 和 services 不需要改动。

## 8. 后端与面向对象实现约束

本章描述目标后端约束，按版本增量落实：

```text
v0.1: 分层、DTO、API 合同、基础状态码、路径安全、只读内容校验
v0.2: 搜索排序合同和前端状态恢复支持
v0.3: 完整启动扫描、缓存、静态资源缓存、性能日志和生命周期管理
v0.4: metadata 原子写入、备份、冲突检测和写入并发控制
```

后续版本实现不能绕过已生效的早期约束。

### 8.1 分层与依赖方向

后端依赖方向固定为：

```text
routes -> controllers -> services -> repositories/models
```

约束：

1. Routes 只注册路径、中间件和 controller，不包含业务逻辑。
2. Controllers 只负责 DTO 校验、参数转换、调用 service 和封装响应，不直接读取文件。
3. Services 负责业务规则、排序、搜索、缓存协调和错误语义。
4. Repositories 负责 JSON、HTML 和文件目录访问，不能反向调用 service。
5. Models 只定义领域实体和存储结构，不依赖 Express。
6. Service 依赖 Repository 接口，不依赖 JSON 实现，以便后续替换 SQLite。
7. 通用能力通过 FileStorageService、LogService、SearchService 组合，不使用全能大类。

### 8.2 DTO 与输入校验

建议使用 Zod 定义 Request DTO、Response DTO、Domain Model 和 Storage Model，四者不能混用。

基础约束：

```text
module: papers | work-summaries | tips | courses
id: ^[a-z0-9]+(?:-[a-z0-9]+)*$
q: 去除首尾空格后最多 100 个字符
tag: 单个最多 30 个字符
difficulty: beginner | intermediate | advanced
sort: relevance | updatedAt | title
order: asc | desc
```

所有路由参数、查询参数和 JSON 文件内容必须校验。校验失败统一返回 `400 INVALID_REQUEST`，不能把无效数据传入 service。

### 8.3 API 版本与响应合同

业务接口统一使用 `/api/v1` 前缀，静态文档继续使用稳定的 `/content` 路径。

成功响应：

```json
{
  "success": true,
  "data": {},
  "meta": {
    "requestId": "req-xxx"
  }
}
```

失败响应：

```json
{
  "success": false,
  "error": {
    "code": "DOCUMENT_NOT_FOUND",
    "message": "Document not found"
  },
  "meta": {
    "requestId": "req-xxx"
  }
}
```

生产响应不得暴露堆栈、绝对路径和内部异常。前端只依赖 `code` 判断错误类型，`message` 用于兜底展示。

### 8.4 HTTP 状态码

```text
200 请求成功
400 INVALID_REQUEST
404 DOCUMENT_NOT_FOUND / CARD_NOT_FOUND / ASSET_NOT_FOUND
409 METADATA_CONFLICT
413 FILE_TOO_LARGE
415 UNSUPPORTED_FILE_TYPE
422 UNSAFE_HTML_CONTENT
500 INTERNAL_SERVER_ERROR
```

### 8.5 文件与文档包限制

初版默认限制：

```text
HTML 最大尺寸: 5 MB
单张图片最大尺寸: 10 MB
单个文档包最大尺寸: 100 MB
文本编码: UTF-8
图片类型: png, jpg, jpeg, webp, gif, svg
```

约束：

1. 禁止绝对路径、`..`、空字节、隐藏文件和可执行文件。
2. 禁止符号链接逃出 storage 根目录。
3. Content-Type 根据实际文件类型确定，不能只信任扩展名。
4. SVG 必须清理脚本、事件属性和外部资源引用。
5. 文件超限时返回明确错误，不允许进程因大文件耗尽内存。

### 8.6 校验时机

```text
导入时: 完整校验 metadata、HTML 结构、安全元素、文件类型和大小
启动时: 检查索引完整性、重复 ID、入口文件和目录结构
读取时: 只执行路径、存在性和状态轻量校验
```

故障处理：

1. metadata 条目本身无法通过结构校验时，跳过该条目并记录错误。
2. metadata 有效但 `index.html`、图片或 TOC 损坏时，保留列表条目并返回 `status: unavailable` 和稳定错误码，供前端展示不可用状态。
3. 单篇文档损坏不能阻止整个本地服务启动。

### 8.7 Metadata 写入与并发

写入流程固定为：

```text
读取并校验旧数据
-> 检查 ID 冲突
-> 写入 metadata.json.tmp
-> 刷新到磁盘
-> 原子替换 metadata.json
-> 更新内存缓存
```

约束：

1. 写入前保留最近一次有效备份。
2. metadata 损坏时只读保护，不自动覆盖源文件。
3. 启动时检查并处理遗留临时文件。
4. 初版同一时刻只允许一个 metadata 写操作。
5. ID 冲突返回 `409 METADATA_CONFLICT`。

### 8.8 缓存与前端刷新

后端可以缓存 metadata、搜索索引和 TOC。缓存失效条件：

1. metadata 文件修改时间变化。
2. `index.html` 修改时间变化。
3. 应用完成新增、修改或删除操作。

HTML 默认使用 `Cache-Control: no-cache` 和 ETag，图片使用 ETag 与较长缓存。这样前端返回阅读页时可以快速恢复，同时本地文件更新后仍能重新验证。

### 8.9 前后端行为对齐

1. 首页全局搜索调用 `/api/v1/search?scope=all`，按模块分组返回。
2. 模块页搜索传入当前 module，只返回该模块结果。
3. 文档列表默认按 `updatedAt desc` 返回，确保前端卡片顺序稳定。
4. 搜索结果返回 `score`，先按相关度排序，同分按 `updatedAt desc`。
5. 文档详情必须返回 `contentUrl`，前端不能自行拼接物理文件路径。
6. TOC 接口只返回 h2、h3、h4 的稳定树结构。
7. 文档损坏时列表项可返回 `status: unavailable`，前端展示不可用状态而不是跳转到空白页。
8. 返回模块页所需的搜索词、滚动位置由前端路由状态保存；后端保证相同查询参数得到稳定排序。
9. 阅读页先请求文档详情确认 `status: available`，再挂载 iframe；不能只依赖 iframe 的 load 事件判断 HTTP 成功。
10. iframe 超过 8 秒未完成加载时，前端进入超时状态并允许重试；后端日志通过 requestId 关联详情请求和内容请求。

### 8.10 配置、日志与生命周期

配置集中定义并在启动时校验：

```text
PORT
STORAGE_ROOT
LOG_LEVEL
LOG_DIR
MAX_HTML_SIZE
MAX_ASSET_SIZE
MAX_PACKAGE_SIZE
SLOW_REQUEST_MS
ALLOWED_IMAGE_TYPES
```

约束：

1. 每个 API 请求生成 requestId，并贯穿 controller、service、repository 和响应。
2. `/content` 响应通过 `X-Request-Id`、ETag、Last-Modified、Content-Security-Policy 和 X-Content-Type-Options 返回诊断与缓存信息。
3. 日志不记录完整 HTML、Markdown 正文和绝对路径。
4. 日志需要按大小或日期轮转，并设置保留期限。
5. 默认慢请求阈值：API 500ms、metadata 100ms、HTML 200ms、搜索 200ms。
6. 服务处理 SIGINT 和 SIGTERM，等待写入结束后关闭日志流。
7. 配置无效时拒绝启动，并输出明确的配置错误。

## 9. 前端页面设计

### 9.1 整体视觉风格

视觉关键词：

1. 淡奶油色。
2. 轻量高级。
3. 安静、清晰、适合长时间阅读。
4. 知识库感，而不是普通后台管理系统。

建议色彩：

```text
背景色: #F7F1E8
主面板: #FFFDF8
强调色: #8B6F47
深文本: #2F2A24
次级文本: #7B7165
边框色: #E6DCCB
柔和绿色: #A7BFA3
柔和蓝灰: #9BAFC3
警示色: #B7795B
```

注意：虽然主色是淡奶油色，但不要让页面完全变成单一米色。应使用深文本、木质棕、低饱和绿、蓝灰来增加层次。

### 9.2 页面结构

页面分为首页、模块页和阅读页三种清晰层级：

1. 首页
   - 页面主体只展示一个全局搜索框和四个模块入口。
   - 四个模块入口使用简洁组件呈现，不展示复杂统计。
   - 搜索框默认搜索全部知识。

2. 模块页
   - 保留左侧导航或顶部导航，用于切换四个模块。
   - 页面固定位置展示当前模块搜索框。
   - HTML 模块内容使用小卡片网格展示。
   - 每张 HTML 卡片只显示标题和关键词，不堆叠摘要、统计或操作按钮。
   - 技巧模块同样使用卡片网格，但可以额外显示一句简短摘要。

3. 阅读页
   - 点击 HTML 卡片后进入独立阅读页。
   - 阅读页展示 HTML 正文、目录和必要的返回操作。
   - 点击技巧卡片后进入技巧详情页。
   - 阅读页不常驻文档列表，保证阅读区域安静、宽敞。

### 9.3 关键组件

建议组件：

1. AppShell
   - 管理整体布局。

2. Sidebar
   - 管理模块导航。

3. SearchBar
   - 首页用于全局搜索，模块页用于当前模块搜索。
   - 在模块切换后保持固定位置和一致尺寸。

4. ModuleEntryGrid
   - 展示首页四个模块入口。

5. DocumentCardGrid
   - 以小卡片网格展示 HTML 文档。

6. DocumentCard
   - 只展示文档标题和关键词。

7. DocumentPreview
   - 展示 HTML 内容。

8. KnowledgeCardGrid
   - 展示技巧卡片墙。

9. KnowledgeCardDetail
   - 展示技巧详情。

10. EmptyState
   - 展示空状态。

11. Tag
   - 展示关键词、标签、难度等信息。

### 9.4 交互设计

1. 首页搜索框始终执行全局搜索。
2. 进入任一模块后，固定搜索框只搜索当前模块。
3. 切换模块时，搜索框位置、宽度和交互保持一致。
4. HTML 文档以小卡片展示，卡片只包含标题和关键词。
5. 点击 HTML 卡片后进入独立阅读页，而不是在模块页常驻预览。
6. 点击技巧卡片后进入技巧详情页。
7. 空数据时展示简洁空状态，不显示生硬错误。
8. HTML 阅读页应有加载状态和失败状态。
9. HTML 阅读页提供目录功能，长文档可以快速跳转到对应章节。
10. 目录应支持当前章节高亮，帮助用户知道正在阅读的位置。

### 9.5 文档卡片规范

论文整理、工作总结和课程归纳使用统一的小卡片组件。

卡片只展示：

1. 文档标题。
2. 关键词标签。

卡片不展示：

1. 长摘要。
2. 作者、来源、更新时间等次级信息。
3. 多个常驻操作按钮。
4. 图片封面和复杂装饰。

视觉要求：

```text
卡片背景: #FFFDF8
卡片边框: #E6DCCB
悬停边框: #CDBB9F
标题颜色: #2F2A24
标签背景: #EFE4D3
标签文字: #6F5838
圆角: 8px 或更小
```

卡片高度应稳定，标题最多显示两行，关键词超出时限制显示数量，避免网格参差不齐。点击卡片任意区域即可进入阅读页。

### 9.6 HTML 文档内容规范

被管理的 HTML 文件本身也必须保持 KnowledgeCloud 的视觉一致性。否则产品外壳很精致，但打开具体内容后风格断裂，会明显降低整体质感。

因此，论文整理、工作总结、课程归纳生成 HTML 时，应统一使用一套 KnowledgeCloud HTML 模板。

#### 9.6.1 HTML 模板原则

1. 每个 HTML 文件必须是完整独立文档，包含 doctype、head、body 和基础 meta。
2. 页面背景、正文容器、标题、标签、表格、代码块、引用块都应使用统一样式。
3. HTML 内容以阅读体验为优先，避免花哨动画、强对比色和大面积深色背景。
4. HTML 文件不应自带复杂交互脚本，避免破坏主产品页面。
5. HTML 宽度应适合在预览区阅读，不能依赖全屏宽度。
6. HTML 模板可以内置少量 CSS，保证单独打开时也有高级感。
7. 前端预览容器仍然负责外层留白、加载态、错误态和安全隔离。

#### 9.6.2 文档包与图片资源规范

论文整理、工作总结和课程归纳应采用“每篇文档一个文件夹”的文档包结构。

推荐结构：

```text
storage/papers/documents/paper-001/
  index.html
  assets/
    architecture.png
    attention-map.png
    experiment-table.png
```

规则：

1. `index.html` 是该文档的唯一入口。
2. 该文档专用图片、图表、截图、附件放入当前文档包的 `assets/` 目录。
3. HTML 内部引用专用图片时使用相对路径，例如 `./assets/architecture.png`。
4. 文档包可以整体移动、复制、归档，尽量不破坏内部图片引用。
5. 只有通用主题 CSS、通用图标、通用组件素材可以从固定的 `/content/shared/...` 路径引用。
6. 不建议在 HTML 中引用远程图片链接，避免断网、链接失效和风格不可控。
7. 图片必须提供有语义的 `alt`，方便检索、无障碍阅读和后续内容理解。

图片写法示例：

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

图片样式建议：

```css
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
```

#### 9.6.3 HTML 基础视觉规范

建议 HTML 文件统一使用以下视觉基调：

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

HTML 内容的主容器建议：

```text
最大宽度: 880px
左右内边距: 32px
上下内边距: 36px
圆角: 0 或 8px
行高: 1.75
正文字号: 15px 或 16px
标题字重: 650 到 750
```

#### 9.6.4 HTML 信息结构

论文、工作总结和课程归纳虽然内容不同，但建议共享统一信息结构：

```text
article.knowledge-document
  header.document-header
    div.document-kicker
    h1.document-title
    p.document-summary
    div.document-meta
    div.document-tags
  nav.document-toc
  main.document-content
    section
      h2
      p
      ul / ol
      blockquote
      table
      pre > code
  footer.document-footer
```

各模块建议展示重点：

1. 论文整理
   - 论文标题、作者、来源、关键词、核心问题、方法、实验结论、可复用观点。

2. 工作总结
   - 时间范围、项目背景、完成事项、问题复盘、经验沉淀、后续行动。

3. 课程归纳
   - 课程名称、章节、知识点、关键定义、例题、易错点、复习提示。

#### 9.6.5 HTML 目录规范

HTML 文档必须支持目录功能。目录可以由 AI 生成时直接写入，也可以由后端读取 HTML 后自动从标题结构中提取。

推荐初版采用后端自动提取目录为主、HTML 内置目录为辅的方式：

1. AI 生成 HTML 时，应使用规范标题层级。
2. 后端读取 HTML 后，通过 HtmlTocService 提取 h2、h3、h4。
3. 如果标题没有 id，后端可以生成稳定锚点 id。
4. 前端 DocumentPreview 根据接口返回的目录数据渲染目录面板。
5. 点击目录项后，预览区滚动到对应章节。

标题层级建议：

```text
h1: 文档标题，每篇文档只出现一次
h2: 一级章节，用于目录主项
h3: 二级章节，用于目录子项
h4: 三级章节，只在内容复杂时使用
```

目录数据结构建议：

```json
[
  {
    "id": "core-idea",
    "title": "核心观点",
    "level": 2,
    "children": [
      {
        "id": "attention-mechanism",
        "title": "注意力机制",
        "level": 3,
        "children": []
      }
    ]
  }
]
```

HTML 中的标题建议写法：

```html
<h2 id="core-idea">核心观点</h2>
<h3 id="attention-mechanism">注意力机制</h3>
```

目录视觉规范：

1. 目录位于 HTML 预览区右侧或预览区内部左侧，具体位置由页面布局决定。
2. 目录使用浅奶油背景，不使用重色块。
3. 当前阅读章节使用 #8B6F47 作为强调色。
4. 子级目录缩进清晰，但不超过三级。
5. 长目录应内部滚动，不挤压正文阅读区。
6. 移动端或窄屏下，目录可收起为顶部按钮或抽屉。

目录交互规范：

1. 点击目录项平滑滚动到对应标题。
2. 滚动正文时，目录自动高亮当前章节。
3. 当前章节变化不应导致页面布局跳动。
4. 如果 HTML 没有可提取标题，目录区域显示简洁空状态。
5. 目录提取失败时，不影响 HTML 正文展示，但需要记录语义化错误日志。

#### 9.6.6 HTML 组件样式规范

HTML 内部应规范以下常用内容块：

1. 摘要块
   - 使用浅奶油或浅木色背景。
   - 左侧可使用细强调线。
   - 用于承载论文摘要、工作结论、课程章节概览。

2. 重点结论块
   - 使用柔和绿色或蓝灰色点缀。
   - 适合展示关键结论、行动项、核心公式。

3. 引用块
   - 背景使用 #F3EBDC。
   - 左边框使用 #8B6F47。
   - 字体颜色保持可读，不使用过浅灰色。

4. 表格
   - 表头使用 #EFE4D3。
   - 行分隔线使用 #E6DCCB。
   - 单元格留白充足，避免密集压迫。

5. 代码块
   - 深色代码背景只用于代码区域，不扩散到整页。
   - 圆角不超过 8px。
   - 代码字号略小于正文。

6. 标签
   - 标签使用胶囊或小矩形样式均可，但圆角不要过大。
   - 标签颜色应低饱和，不使用高亮荧光色。

#### 9.6.7 HTML 模板文件建议

后续开发时建议在项目中增加模板目录：

```text
templates/
  html/
    knowledge-document.template.html
    knowledge-document.theme.css
    examples/
      paper-example.html
      work-summary-example.html
      course-example.html
```

AI 生成 HTML 时，应优先套用 `knowledge-document.template.html` 和 `knowledge-document.theme.css` 的结构与类名。

如果后续希望将 AI 生成的原始 HTML 自动规范化，可以增加：

```text
HtmlStyleNormalizeService
  - normalize(html)
  - injectTheme(html)
  - validateStructure(html)
```

该服务只负责样式和结构规范化，不负责业务数据读取。

### 9.7 技巧卡片内容规范

技巧卡片既是列表中的视觉组件，也是知识内容本身的表达单元。卡片需要与产品风格一致，同时保持信息密度适中，便于快速扫描和复习。

#### 9.7.1 卡片视觉规范

技巧卡片建议使用：

```text
卡片背景: #FFFDF8
页面背景: #F7F1E8
主标题: #2F2A24
摘要文字: #6F665C
边框: #E6DCCB
悬停边框: #CDBB9F
标签背景: #EFE4D3
标签文字: #6F5838
重点标记: #A7BFA3 或 #9BAFC3
阴影: 轻阴影，透明度低，避免厚重卡片感
圆角: 8px 或更小
```

卡片不应使用过大的圆角、强渐变、彩色阴影或花哨装饰。整体应像一组精致的知识便签，而不是营销页面卡片。

#### 9.7.2 卡片信息结构

列表卡片建议结构：

```text
article.knowledge-card
  div.card-header
    span.card-category
    span.card-difficulty
  h3.card-title
  p.card-summary
  div.card-tags
  div.card-footer
    span.card-scenario
    span.card-updated-at
```

详情卡片建议结构：

```text
article.knowledge-card-detail
  header
    h1
    p.summary
    div.tags
  section
    h2 使用场景
    p
  section
    h2 操作步骤
    ol
  section
    h2 注意事项
    ul
  section
    h2 示例
    pre > code
```

#### 9.7.3 卡片内容写作规范

每张技巧卡片建议遵守以下内容格式：

1. 标题
   - 使用可行动的短句。
   - 例如“用请求耗时拆分定位慢接口”，避免“性能优化技巧一”。

2. 摘要
   - 一到两句话说明这个技巧解决什么问题。

3. 使用场景
   - 说明什么时候应该使用这张卡片。

4. 操作步骤
   - 使用有顺序的步骤。
   - 每一步尽量短，便于执行。

5. 注意事项
   - 记录容易踩坑的点。

6. 示例
   - 能给命令、代码片段或实际案例时，优先给示例。

#### 9.7.4 卡片与 HTML 的一致性

卡片与 HTML 文档应共享以下基础设计变量：

1. 色彩变量。
2. 字体变量。
3. 标签样式。
4. 代码块样式。
5. 表格样式。
6. 引用块样式。
7. 内容最大宽度。

建议前端提供统一主题文件：

```text
web/src/styles/theme.css
```

HTML 模板提供同源的静态主题文件：

```text
templates/html/knowledge-document.theme.css
```

两者的设计变量应保持一致。后续如果调整产品主色，只需要同步这两份主题文件。

### 9.8 页面过渡与跳转规范

页面跳转需要保持轻柔、连续，但不使用大幅缩放、翻页或复杂场景动画。

基础参数：

```text
普通过渡时长: 160ms
页面进入时长: 220ms
缓动函数: cubic-bezier(0.22, 1, 0.36, 1)
进入位移: 4px 到 8px
```

交互规则：

1. 首页进入模块页时，页面主体使用轻微淡入和向上位移，导航与搜索框位置保持稳定。
2. 模块之间切换时，不整页闪白；保留 AppShell，只替换内容区域。
3. 模块卡片网格切换时使用短淡入，不逐张播放明显延迟动画。
4. 点击文档卡片后立即显示阅读页骨架，HTML iframe 加载完成后交叉淡入。
5. 返回模块页时恢复原搜索词、滚动位置和卡片列表状态。
6. 目录点击只执行平滑滚动，不触发页面级动画。
7. 加载超过 150ms 时显示骨架占位，避免空白页面。
8. 动效不能改变布局尺寸，避免卡片、搜索框或正文跳动。
9. 用户启用 `prefers-reduced-motion: reduce` 时，禁用位移和平滑滚动，只保留必要的短淡入或直接切换。

推荐使用 React Router 保持单页应用跳转，由统一的 PageTransition 组件控制内容区域过渡。初版不引入重型动画库，优先使用 CSS transition；只有确实需要路由退出动画时再评估轻量动画方案。

## 10. 接口设计草案

### 10.1 获取模块文档列表

```text
GET /api/v1/documents/:module
```

module 可选值：

```text
papers
work-summaries
courses
```

响应：

```json
{
  "success": true,
  "data": [
    {
      "id": "paper-001",
      "title": "Attention Is All You Need",
      "summary": "Transformer 架构论文整理",
      "keywords": ["Transformer", "Attention"],
      "status": "available",
      "updatedAt": "2026-06-22T10:00:00+08:00"
    }
  ],
  "meta": {
    "total": 1,
    "sort": "updatedAt",
    "order": "desc",
    "requestId": "req-xxx"
  }
}
```

### 10.2 获取文档详情

```text
GET /api/v1/documents/:module/:id
```

### 10.3 获取 HTML 内容

```text
GET /content/:module/:id/
```

该接口直接返回文档包中的 `index.html`，并以当前 URL 作为相对资源基准。例如：

```text
/content/papers/paper-001/
/content/papers/paper-001/assets/architecture.png
```

阅读页使用同源 iframe 加载该 URL：

```html
<iframe
  src="/content/papers/paper-001/"
  sandbox="allow-same-origin"
  title="Attention Is All You Need"
></iframe>
```

初版不使用 `srcDoc`，也不通过 JSON 返回 HTML 字符串，避免 `./assets` 相对路径解析错误。

文档详情接口返回稳定内容地址：

```json
{
  "success": true,
  "data": {
    "id": "paper-001",
    "title": "Attention Is All You Need",
    "contentUrl": "/content/papers/paper-001/",
    "status": "available"
  }
}
```

### 10.4 获取 HTML 目录

```text
GET /api/v1/documents/:module/:id/toc
```

响应：

```json
{
  "success": true,
  "data": {
    "toc": [
      {
        "id": "core-idea",
        "title": "核心观点",
        "level": 2,
        "children": []
      }
    ]
  }
}
```

目录使用独立 JSON 接口返回。前端并行请求文档详情和目录数据，iframe 通过 `contentUrl` 加载 HTML。

初版采用同源 iframe。DocumentPreview 在 iframe 加载完成后读取标题元素，点击外层目录时调用 iframe 内部滚动；正文滚动时通过 `IntersectionObserver` 更新外层目录高亮。后续如果改为跨域或更严格隔离，再使用 `postMessage` 通信。

### 10.5 获取技巧卡片列表

```text
GET /api/v1/cards
```

支持查询参数：

```text
keyword
tag
difficulty
```

### 10.6 获取技巧卡片详情

```text
GET /api/v1/cards/:id
```

### 10.7 搜索

```text
GET /api/v1/search?q=transformer&scope=all
```

scope 可选值：

```text
all
papers
work-summaries
tips
courses
```

全局搜索响应按模块分组，直接对应前端全局结果页：

```json
{
  "success": true,
  "data": {
    "groups": [
      {
        "module": "papers",
        "total": 1,
        "items": [
          {
            "id": "paper-001",
            "title": "Attention Is All You Need",
            "keywords": ["Transformer", "Attention"],
            "score": 0.96,
            "status": "available",
            "updatedAt": "2026-06-22T10:00:00+08:00"
          }
        ]
      }
    ]
  },
  "meta": {
    "query": "transformer",
    "scope": "all",
    "requestId": "req-xxx"
  }
}
```

模块搜索可以返回扁平 `items`，但单条结果字段必须与全局搜索条目一致，避免前端维护两套卡片映射逻辑。

## 11. 日志设计

### 11.1 日志原则

日志必须有语义，能够回答以下问题：

1. 系统发生了什么？
2. 哪个模块发生的？
3. 关联的请求或文件是什么？
4. 耗时多少？
5. 是否成功？
6. 失败原因是什么？

避免以下日志：

```text
console.log("111")
console.log("test")
console.log(data)
```

推荐日志：

```json
{
  "level": "info",
  "event": "document.list.success",
  "module": "papers",
  "total": 24,
  "durationMs": 13,
  "timestamp": "2026-06-22T10:00:00+08:00"
}
```

### 11.2 日志类型

1. app.log
   - 系统启动、配置加载、正常业务事件。

2. error.log
   - 文件不存在、JSON 解析失败、接口异常、路径非法。

3. performance.log
   - 接口耗时、文件读取耗时、搜索耗时、HTML 渲染请求耗时。

### 11.3 关键日志事件

```text
server.start
server.stop
document.list.request
document.list.success
document.detail.success
document.html.read.success
document.html.read.failed
document.content.missing
document.content.rejected
document.toc.extract.success
document.toc.extract.failed
card.list.success
card.detail.success
search.request
search.success
storage.json.read.failed
storage.path.invalid
api.request.completed
api.request.failed
```

## 12. 搜索设计

初版搜索采用本地 metadata 搜索。

### 12.1 搜索字段

HTML 文档搜索：

1. title
2. summary
3. keywords
4. authors
5. source

技巧卡片搜索：

1. title
2. summary
3. content
4. tags
5. scenario

### 12.2 搜索策略

初版搜索策略：

1. 全部转小写。
2. 使用 Unicode NFKC 归一化，合并连续空格并忽略常见标点差异。
3. 英文忽略大小写，中文使用字符级 contains 匹配。
4. 多个以空格分隔的关键词初版使用 AND 语义，所有关键词都命中才返回。
5. 对标题、标签、关键词进行 contains 匹配。
6. 标题权重 5，标签和关键词权重 3，摘要权重 2，技巧正文权重 1。
7. 初版不扫描 HTML 正文，只搜索 metadata；技巧卡片可以搜索 Markdown 正文。
8. 得分相同时按 `updatedAt desc`，仍相同时按 `id asc`，保证结果稳定。

后续可以升级为：

1. Fuse.js 模糊搜索。
2. Lunr.js 本地全文索引。
3. SQLite FTS。
4. 向量搜索和语义检索。

### 12.3 搜索交互约束

1. 首页搜索为全局搜索，按回车后进入独立搜索结果页。
2. 全局搜索结果按论文整理、工作总结、技巧归纳、课程归纳分组展示。
3. 模块页搜索只过滤当前模块，并在输入后实时更新卡片网格。
4. 模块搜索使用 200ms 防抖，避免每次按键立即重复计算。
5. 空搜索词显示当前模块全部内容，不发起无意义搜索事件。
6. 默认排序为 `updatedAt` 倒序；搜索后先按匹配分数排序，同分时按 `updatedAt` 倒序。
7. HTML 文档卡片最多展示 3 个关键词，剩余关键词显示为数量提示，例如 `+2`。
8. 初版本地数据量较小时一次加载全部结果，不实现分页；数据超过 500 条后再评估分页或虚拟列表。
9. 从搜索结果进入阅读页后再返回，应恢复搜索词、范围、滚动位置和结果列表。

## 13. 文件安全与异常处理

### 13.1 文件路径安全

FileStorageService 必须限制只能读取 storage 目录下的文件。

需要防止以下风险：

1. 路径穿越，例如 ../../secret.txt。
2. 读取非 HTML 或非 JSON 文件。
3. metadata 中记录了不存在的文件。

### 13.2 HTML 内容安全

HTML 文档即使由本地 AI 生成，也按不完全可信内容处理。

初版约束：

1. 禁止 HTML 文档包含 JavaScript。
2. 禁止远程脚本、远程字体、外部 CDN 和远程图片。
3. 禁止表单提交、弹窗、自动刷新和自动跳转。
4. 禁止 HTML 访问或修改父页面。
5. iframe 使用 `sandbox="allow-same-origin"`，不添加 `allow-scripts`、`allow-forms`、`allow-popups` 或 `allow-top-navigation`。
6. 内容服务只允许读取当前文档包以及明确配置的公共资源目录。
7. 服务端返回合理的 Content-Type，并设置内容安全策略响应头。
8. 导入或首次读取 HTML 时执行结构校验，发现 script、iframe、form 等禁用元素时拒绝展示并记录日志。

初版目录联动依赖同源访问，但不依赖文档脚本。所有目录解析、滚动控制和章节高亮逻辑由主应用完成。

### 13.3 Metadata 一致性约束

1. `metadata.json` 是内容展示的唯一索引来源。
2. 文档包存在但未登记 metadata 时，不在前端展示。
3. metadata 指向不存在的 `index.html` 时，该条目标记为不可用，并记录 `document.content.missing` 日志。
4. `id` 在同一模块内必须唯一，并与文档包目录名保持一致。
5. 新增文档的顺序为：创建文档包、校验内容、最后写入 metadata。
6. 删除文档时同时删除 metadata 记录；是否删除物理文件必须由明确操作确认。
7. 写入 JSON 时使用临时文件加原子替换，避免中途写入导致文件损坏。
8. 初版本机单用户场景不支持并发写入；后续增加编辑功能时再加入文件锁。

### 13.4 异常响应

统一响应格式：

```json
{
  "success": false,
  "error": {
    "code": "DOCUMENT_NOT_FOUND",
    "message": "Document not found"
  },
  "meta": {
    "requestId": "req-xxx"
  }
}
```

建议错误码：

```text
INVALID_MODULE
INVALID_REQUEST
DOCUMENT_NOT_FOUND
CARD_NOT_FOUND
HTML_FILE_NOT_FOUND
UNSAFE_HTML_CONTENT
ASSET_NOT_FOUND
FILE_TOO_LARGE
UNSUPPORTED_FILE_TYPE
METADATA_PARSE_FAILED
METADATA_CONFLICT
INVALID_STORAGE_PATH
INTERNAL_SERVER_ERROR
```

## 14. 本地部署方式

初版建议前后端分离运行：

```text
server: http://localhost:3001
web:    http://localhost:5173
```

开发启动流程：

```text
1. 启动后端服务
2. 后端加载 storage 配置
3. 后端检查 metadata.json 是否存在
4. 启动前端服务
5. 前端调用 /api/v1/health 检查后端状态
```

后续可以将前端构建产物由后端托管，形成单端口本地应用。

## 15. 测试设计

### 15.1 v0.1 后端测试

重点测试：

1. JsonDocumentRepository 和 JsonCardRepository 能正确读取并校验 JSON。
2. DocumentService 能按模块返回文档。
3. DocumentService 能解析文档包入口并返回稳定 contentUrl。
4. ContentController 能通过稳定 URL 返回 index.html 和相对资源。
5. HTML 安全校验能拒绝脚本、表单和非法外部资源。
6. HtmlTocService 能从 h2、h3、h4 中提取目录。
7. DocumentService 能返回 contentUrl 和目录数据。
8. CardService 能返回技巧卡片。
9. SearchService 能按标题、标签、关键词命中。
10. FileStorageService 能阻止非法路径。
11. Controller 能返回统一响应格式。
12. DTO 能拒绝非法 module、id、搜索词和排序参数。
13. 路径穿越、符号链接越界、隐藏文件和错误 Content-Type 被拒绝。
14. metadata 重复 ID、损坏 JSON 和入口文件缺失能产生明确错误。
15. API 返回 requestId，且响应中不暴露绝对路径和堆栈。

### 15.2 v0.1 前端测试

重点测试：

1. 首页只展示全局搜索框和四个模块入口。
2. 首页搜索能够搜索全部知识，并进入按模块分组的基础结果页。
3. 模块切换正常，搜索框位置保持稳定。
4. 模块搜索只过滤当前模块内容。
5. HTML 文档卡片只展示标题和关键词。
6. 点击文档卡片后进入独立阅读页。
7. HTML 阅读页目录渲染正常，点击目录可以跳转到对应章节。
8. 滚动 HTML 正文时，目录当前章节高亮正常。
9. 技巧卡片列表和详情正常。
10. 页面跳转使用基础短淡入，HTML 加载期间不出现空白闪烁。
11. 空状态和错误状态展示正常。

### 15.3 v0.1 手动验收

v0.1 验收标准：

1. 首页只展示全局搜索框和四个模块入口，不展示统计、最近访问等附加内容。
2. 首页搜索框可以搜索全部模块的知识。
3. 进入任一模块后，固定搜索框只搜索当前模块。
4. 论文整理、工作总结和课程归纳以小卡片网格展示。
5. HTML 文档卡片只展示标题和关键词。
6. 点击 HTML 卡片可以进入独立阅读页查看对应 HTML。
7. 技巧归纳以卡片形式展示。
8. 日志文件中能看到服务启动、接口访问、内容读取失败和未处理异常。
9. 页面整体符合淡奶油色、高级、清晰的视觉要求。
10. 被预览的 HTML 文件使用统一模板，打开后与产品外壳没有明显视觉断裂。
11. 技巧卡片列表和详情页共享产品主题变量，标题、标签、代码块、引用块风格一致。
12. HTML 阅读页可以展示目录，并支持点击目录跳转到对应章节。
13. 页面切换使用基础短淡入，HTML 加载期间不会闪白。

### 15.4 后续版本测试增量

v0.2 增加：

1. 模糊搜索、标签筛选和稳定排序测试。
2. 搜索词、滚动位置和路由状态恢复测试。
3. 响应式、移动端目录、键盘操作和减少动态效果测试。
4. iframe 超时、重试和完整骨架过渡测试。

v0.3 增加：

1. metadata、TOC 和搜索缓存失效测试。
2. ETag、Last-Modified 和资源缓存测试。
3. 启动完整性扫描和损坏文档隔离测试。
4. requestId、日志轮转、慢请求和优雅关闭测试。

v0.4 增加：

1. 导入、编辑、删除和校验报告测试。
2. metadata 原子写入中断恢复测试。
3. 写入冲突、备份恢复和单写锁测试。

## 16. 版本推进规则

每个版本遵守以下推进规则：

1. 从主干创建独立版本分支。
2. 先确认该版本范围和验收标准，不在开发中途追加下一版本能力。
3. 按纵向功能闭环开发，每个闭环同时包含必要的后端、前端和测试。
4. 每完成一个闭环就运行测试并进行界面验证。
5. 版本验收通过后再合并，并以 `v0.x.0` 标记版本。
6. storage 和 metadata 发生结构变化时必须提供迁移说明。
7. 新版本不得让已有文档包失效，除非提供自动迁移工具。

建议版本顺序：

```text
v0.1 最小闭环
-> v0.2 搜索与体验
-> v0.3 稳定性与观测
-> v0.4 内容管理
-> 根据真实使用反馈决定后续版本
```

## 17. v0.1 开发顺序

v0.1 按纵向闭环推进：

1. 建立 server、web、storage 和共享类型基础结构。
2. 准备每个模块至少一份示例数据和一篇带图片、目录的 HTML。
3. 完成 JSON Repository、文档列表接口和首页四模块入口。
4. 完成模块卡片网格与模块内基础搜索。
5. 完成文档详情、`/content` 服务、阅读页和图片加载。
6. 完成 TOC 提取、目录跳转和章节高亮。
7. 完成技巧卡片接口、卡片网格和 Markdown 详情页。
8. 完成首页基础全局搜索和按模块分组的基础结果页。
9. 加入路径安全、iframe sandbox、统一错误响应和必要日志。
10. 完成淡奶油主题、基础过渡、加载状态与错误状态。
11. 运行 v0.1 自动测试和手动验收，修复问题后发布 `v0.1.0`。

## 18. 设计结论

KnowledgeCloud 应定位为一个本地优先、文件驱动、界面精致的个人知识管理工具。

架构上，使用 routes、controllers、services、models 四层结构，并通过面向对象方式拆分职责。存储上，使用 HTML 文件和 JSON 元数据索引，避免过早引入数据库。前端上，采用淡奶油色为基础的知识工作台设计，用模块导航、列表、预览区和知识卡片构成核心体验。

项目采用增量版本交付。v0.1 先完成内容浏览的最小闭环，后续版本再逐步加入搜索体验、稳定性、内容管理和高级知识能力，避免初期范围过大导致长期无法形成可用产品。
