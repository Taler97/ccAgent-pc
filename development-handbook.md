# 英语单词记忆 App · 后端开发手册
v1.0 · 2026-12-10

> 本手册为后端工程师**直接开工的执行依据**，所有实现必须严格对齐以下三份核心文档：
> - 产品需求：[英语单词记忆App_PRD_v1.0_融合版.docx](file:///workspace/英语单词记忆App_PRD_v1.0_融合版.docx)
> - 接口契约：[api-contract.md](computer:///workspace/api-contract.md)
> - 数据表设计：[db-schema.md](computer:///workspace/db-schema.md)

---

## 1. 项目总览

### 1.1 服务划分核心原则
| 原则 | 说明 |
|---|---|
| 独立部署 | 每个服务可单独启动、单独升级、单独扩容 |
| 独立数据库 | 6个服务各有独立DB，**无跨库JOIN，无跨库外键** |
| 只走HTTP | 服务间通信仅通过HTTP + JSON，内部调用带 `X-Service` 头鉴权（网关白名单校验） |
| 单一权威 | 每份数据只有一个服务能写（例：学习记录只有SRS能写，词条只有单词服务能写） |
| 降级友好 | 下游服务挂了，上游必须返回兜底结果（例：训练中心挂了，SRS用硬编码冷参数） |

### 1.2 三个内容域与服务映射
```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│   单词内容域     │  │  学习复习域      │  │   阅读域        │
│   （静态内容）   │  │  （用户行为）    │  │  （真实场景）    │
├─────────────────┤  ├─────────────────┤  ├─────────────────┤
│ svc-word        │  │ svc-srs         │  │ svc-read        │
│ 单词服务        │  │ 学习复习服务     │  │ 阅读服务        │
└─────────────────┘  └─────────────────┘  └─────────────────┘
        ▲                    ▲                    ▲
        │ 被依赖              │                    │
        │                    │                    │
┌───────┴────────────────────┴────────────────────┴───────┐
│                  支撑层（不碰业务内容）                    │
├─────────────────┬─────────────────┬─────────────────────┤
│ svc-user        │ svc-train       │ svc-stats           │
│ 用户服务        │ 训练中心服务     │ 统计服务             │
└─────────────────┴─────────────────┴─────────────────────┘
```

### 1.3 服务总览表
| 服务ID | 服务名称 | 归属 | 优先级 | 核心职责 | 上游依赖 | 下游被依赖 |
|---|---|---|---|---|---|---|
| `svc-user` | 用户服务 | 支撑 | P0 | 账号、全局设置、FSRS模型状态 | 无（所有服务依赖它的鉴权） | 所有服务 |
| `svc-word` | 单词服务 | 内容 | P0 | 词条、词关系、例句、**词元归一** | 无（纯内容服务） | svc-srs、svc-read |
| `svc-srs` | 学习复习服务 | 主流程 | P0 | 词书、**分层随机抽词**、学习/复习会话、FSRS调度、生词本 | svc-user、svc-word、svc-train | svc-read、svc-train、svc-stats |
| `svc-read` | 阅读服务 | 主流程 | P0 | 文章、**生词率计算**、画布标注、划词查询 | svc-user、svc-word、svc-srs | svc-stats |
| `svc-train` | 训练中心服务 | 智能 | P2 | FSRS冷参数、**个性化训练**、模型切换 | svc-user、svc-srs | svc-srs |
| `svc-stats` | 统计服务 | 支撑 | P1 | 聚合报表、负荷预测 | 所有业务服务 | 无（仅被前端读） |

---

## 2. 各服务详细功能清单

### 2.1 svc-user · 用户服务
#### 服务边界红线
> **绝对禁止存储任何业务数据**（词条、学习记录、阅读记录），只存用户身份、设置、FSRS模型元信息。所有需要用户身份的服务必须调本服务的 `POST /auth/verify` 内部接口验 token。

| 功能模块 | 功能ID | 实现内容 | 依赖表 | 暴露接口 | 优先级 | 关联PRD |
|---|---|---|---|---|---|---|
| 账号鉴权 | USER-01 | 注册（邮箱+密码/匿名临时账号），签发JWT | `users` | `POST /auth/register` | P0 | 2.1 |
| 账号鉴权 | USER-02 | 登录，校验密码返回JWT + user_id | `users` | `POST /auth/login` | P0 | 2.1 |
| 账号鉴权 | USER-03 | JWT验签中间件（所有HTTP请求的前置拦截） | 无（内置） | - | P0 | 全局约定 |
| 账号鉴权 | USER-04 | 内部接口：验token返回user_id（给其他服务调） | `users` | `POST /internal/auth/verify` | P0 | 全局约定 |
| 用户信息 | USER-05 | 获取当前用户基本信息 | `users` | `GET /me` | P0 | 2.1 |
| 全局设置 | USER-06 | 读写学习设置（每日新词量、辨析自动弹开、提示开关） | `user_settings` | `GET /me/settings`、`PUT /me/settings` | P0 | FR-01 |
| 模型状态 | USER-07 | 展示FSRS模型状态（通用/专属 + 训练进度） | `fsrs_models` | `GET /me/model-status` | P2 | FR-07 |
| 数据准备度 | USER-08 | 计算个性化训练门槛的四项指标（调svc-srs内部接口） | - | - | P2 | FR-07 |

#### 最小启动预置数据
- 1个测试用户：`user_id=u_000001`，邮箱 `test@demo.com`，密码 `123456`
- 1条用户设置：默认每日新词20、自动弹辨析开、提示开

---

### 2.2 svc-word · 单词服务
#### 服务边界红线
> **绝对禁止存储任何用户级数据**（学习状态、生词标记、用户查询历史），只存词条内容、词关系、例句。所有「查词元归一」的请求必须走 `word_inflections` 表的 `idx_form` 索引，禁止全表扫描 `words.lemma`。

| 功能模块 | 功能ID | 实现内容 | 依赖表 | 暴露接口 | 优先级 | 关联PRD |
|---|---|---|---|---|---|---|
| 词条详情 | WORD-01 | 按ID返回完整单词详情（音标、词性、中英释义、词形） | `words`、`word_inflections` | `GET /words/{word_id}` | P0 | FR-01 |
| 词关系 | WORD-02 | 返回所有关系（同义/反义/形近/派生 + 差异说明） | `word_relations` | `GET /words/{word_id}/relations` | P0 | FR-01、FR-04 |
| 例句 | WORD-03 | 取词条例句（优先展示标is_primary的） | `word_examples` | 合并到GET /words/{word_id}返回 | P0 | FR-01 |
| 词元归一 | WORD-04 | **内部接口**：单/批量把拼写转成lemma + word_id | `word_inflections`、`words` | `GET /lemmas/{spelling}`、`POST /internal/lemmas/batch` | P0 | R-06（生词率口径） |
| 批量取词 | WORD-05 | **内部接口**：批量返回WordRef简版对象 | `words` | `POST /internal/words/batch-refs` | P0 | 学习会话组装卡片 |
| 搜索 | WORD-06 | 拼写/前缀/模糊搜索返回WordRef列表 | `words`（前缀索引 `idx_spelling_prefix`） | `GET /words?keyword=xxx` | P1 | - |
| 内容审核 | WORD-07 | 词关系的草稿/发布审核（给内容运营后台） | `word_relations` | 内部审核接口 | P1 | FR-11 |

#### 最小启动预置数据
- 2000条CET4高频词（覆盖前50%词频层），每条带音标、词性、中文释义
- 100组易混词对（affect/effect、considerable/considerate等），带差异标签 + 对比例句
- 所有词的词形变化（过去式、现在分词等）

---

### 2.3 svc-srs · 学习复习服务（**核心主流程**）
#### 服务边界红线
> **唯一能写学习状态/复习记录/生词本的服务**。绝对禁止其他服务修改 `learning_states` / `review_records` / `notebook_entries`。每次复习评分后，必须调svc-train的 `POST /internal/fsrs/compute` 算下次间隔，禁止硬编码间隔天数。

| 功能模块 | 功能ID | 实现内容 | 依赖表 | 暴露接口 | 优先级 | 关联PRD |
|---|---|---|---|---|---|---|
| 词书管理 | SRS-01 | 词书列表/详情（含三层剩余分布） | `books`、`book_words` | `GET /books`、`GET /books/{book_id}` | P0 | FR-02 |
| 词书加入 | SRS-02 | 加入/切换当前词书（同一时间只有一本当前） | `user_books` | `POST /books/{book_id}/join`、`PUT /books/current` | P0 | FR-02 |
| 分层抽词 | SRS-03 | **核心逻辑**：按高频5/中频3/低频2抽N个未学词，跨天去重，层抽空配额顺延 | `daily_draws`、`daily_draw_words`、`learning_states` | `POST /daily/draw` | P0 | FR-02、R-07 |
| 跳过标记 | SRS-04 | 标记词已跳过（计入已见，不再抽到） | `learning_states.is_skipped` | `POST /words/{word_id}/skip` | P0 | FR-02 |
| 今日任务 | SRS-05 | 按优先级返回三部分队列（昨日未过→到期复习→新词），复习积压时自动降新词量 | `learning_states.next_review_at`、`daily_draws` | `GET /today/tasks` | P0 | FR-03、R-02 |
| 新词会话 | SRS-06 | 开始/继续新词学习会话，从svc-word取详情组装卡片流，支持断点续学 | `sessions`、`learning_states`、调svc-word | `POST /sessions/new/start` | P0 | FR-03 |
| 新词自评 | SRS-07 | 提交新词自评（Again/Hard/Good），写入 `new_word_records`；**当天不排复习，次日起进入队列** | `new_word_records`、`learning_states` | `POST /sessions/new/{id}/submit` | P0 | FR-03、R-08 |
| 复习会话 | SRS-08 | 开始/继续复习会话，返回到期卡片（带FSRS预测间隔标签） | `sessions`、`learning_states.next_review_at` | `POST /sessions/review/start` | P0 | FR-05 |
| 复习评分 | SRS-09 | 提交复习评分（Again/Hard/Good/Easy + 是否用了提示），**调svc-train算间隔**，写入 `review_records`，更新 `learning_states` | `review_records`、`learning_states`、调svc-train | `POST /sessions/review/{id}/submit` | P0 | FR-05、R-09 |
| 会话结束 | SRS-10 | 主动结束会话，写入 `sessions.finished_at` | `sessions` | `POST /sessions/{mode}/{id}/finish` | P0 | - |
| 生词本 | SRS-11 | 自动收集（未学/忘记/阅读查词）+ 手动添加，按来源筛选，批量加入复习队列 | `notebook_entries` | `POST /notebook/add`、`GET /notebook`、`POST /notebook/batch-review` | P0 | FR-09 |
| 连续天数 | SRS-12 | 计算连续天数（以「完成当日复习」为准，不以打开App为准） | `daily_draws`、`review_records` | 合并到 `GET /today/tasks` 返回 | P0 | R-10 |
| 拼写测验 | SRS-13 | P1实现：三级提示（L1读音→L2字母→L3答案），三态判定（独立答对/提示通过/未通过） | `review_records.hint_level` | 会话内卡片的一种新题型 | P1 | FR-06 |
| 复习负荷预测 | SRS-14 | P1实现：计算未来7天到期量（用learning_states的next_review_at聚合） | - | 合并到 `GET /today/tasks` 返回 | P1 | FR-05 |
| 内部接口：批量查学习状态 | SRS-15 | **给svc-read用**：批量返回一组词的LearningState | `learning_states` | `POST /internal/words/state/batch` | P0 | 阅读生词率计算 |
| 内部接口：拉复习记录 | SRS-16 | **给svc-train用**：按用户+时间范围拉全量复习记录 | `review_records` | `POST /internal/records/review/batch` | P2 | 训练中心数据来源 |

#### 最小启动预置数据
- 1本CET4词书：`book_id=b_0001`，绑定svc-word的2000个高频词
- 用户 `u_000001` 加入词书，设为当前词书

---

### 2.4 svc-train · 训练中心服务（P0先跑冷参数，P2做个性化）
#### 服务边界红线
> **纯计算服务，绝对禁止写任何学习记录/复习记录/生词本**。只返回FSRS调度的间隔建议，最终写入由svc-srs完成。P0阶段只硬编码一套通用冷参数跑compute，训练逻辑P2再做。

| 功能模块 | 功能ID | 实现内容 | 依赖表 | 暴露接口 | 优先级 | 关联PRD |
|---|---|---|---|---|---|---|
| 冷参数管理 | TRAIN-01 | 存储/读取通用FSRS冷参数 | `fsrs_params_universal` | `GET /internal/fsrs/params/universal` | P0 | FR-05 |
| 间隔计算 | TRAIN-02 | **核心接口**：输入当前状态 + 评分 + 是否用提示 → 返回新间隔/稳定度/难度 | `fsrs_params_universal`（P0）/ `fsrs_params_personalized`（P2） | `POST /internal/fsrs/compute` | P0 | FR-05 |
| 数据准备度 | TRAIN-03 | 计算个性化训练门槛四项指标（拉svc-srs复习记录算） | 调svc-srs内部接口 | `GET /training/readiness` | P2 | FR-07 |
| 训练触发 | TRAIN-04 | 满足门槛后启动异步训练任务，拉svc-srs全量复习记录训练专属权重 | `training_runs`、调svc-srs | `POST /training/trigger` | P2 | FR-07 |
| 训练进度 | TRAIN-05 | 返回训练状态（pending/running/completed/failed）+ 留出验证的损失对比 | `training_runs` | `GET /training/status` | P2 | FR-07 |
| 模型切换 | TRAIN-06 | 启用/回退专属模型，通知svc-srs后续评分用新模型 | `fsrs_params_personalized`、`fsrs_models`（调svc-user） | `POST /model/activate`、`POST /model/rollback` | P2 | FR-07 |
| 定时重训 | TRAIN-07 | 正式个性化后，每30天或数据+30%自动触发重训 | `training_runs`、调svc-srs | 内部定时任务 | P2 | FR-07 |

#### 最小启动预置数据
- 1套通用FSRS冷参数（参考FSRS官方默认值：D=0.9，S0=1，S∞=5，难度衰减=0.5等）

---

### 2.5 svc-read · 阅读服务
#### 服务边界红线
> **绝对禁止修改svc-srs的任何数据**（学习状态、复习记录）。加入生词本必须调svc-srs的**公开接口** `POST /notebook/add`，禁止内部接口直接写。生词率计算完全在本服务内部完成（词元归一→批量查SRS学习状态→算），其他服务不介入。

| 功能模块 | 功能ID | 实现内容 | 依赖表 | 暴露接口 | 优先级 | 关联PRD |
|---|---|---|---|---|---|---|
| 文章列表 | READ-01 | 按「对你最合适」排序（生词率2-5%优先），卡片含词数/时长/生词率徽章 | `articles` | `GET /articles?sort=suitability` | P0 | FR-08 |
| 文章详情 | READ-02 | 返回正文（按段落→句子→词token切好的body_json） | `articles.body_json` | `GET /articles/{article_id}` | P0 | FR-08 |
| 阅读前报告 | READ-03 | **核心逻辑**：实时生词率计算（词元归一→批量查SRS学习状态→词元去重口径统计），返回生词率徽章 + 生词预览 | 调svc-word的lemmas-batch、调svc-srs的state-batch | `GET /articles/{id}/pre-report` | P0 | FR-08、R-06 |
| 画布读取 | READ-04 | 获取用户×文章的画布状态（视图+标注） | `user_article_canvases` | `GET /articles/{id}/canvas` | P0 | FR-08 |
| 画布保存 | READ-05 | **乐观锁写入**：覆盖式保存整个标注对象（前端传canvas_version，冲突返回5001） | `user_article_canvases` | `PUT /articles/{id}/canvas` | P0 | FR-08 |
| 划词查询 | READ-06 | 选中单词→简版释义+是否生词+一键加入生词本 | 调svc-word的lemmas-batch、调svc-srs的state-batch | `POST /articles/{id}/word-lookup` | P0 | FR-08 |
| 标注可见性 | READ-07 | 隐藏/显示所有标注（修改 `annotations_hidden` 标记，不删标注） | `user_article_canvases.annotations_hidden` | `POST /articles/{id}/annotations/hide` | P0 | FR-08 |
| 文章导入 | READ-08 | P1实现：用户粘贴文本→自动分词建索引→入库 | `article_imports`、`articles` | `POST /articles/import` | P1 | FR-08 |
| LLM语法拆分 | READ-09 | P2实现：按句触发，缓存拆分结果 | `article_llm_splits` | `POST /articles/{id}/llm-split/{sentence_id}` | P2 | FR-08 |

#### 最小启动预置数据
- 5篇分级文章：2篇easy（生词率≤3%）、2篇moderate（3-7%）、1篇challenging（7-12%），每篇200-500词
- 所有文章的 `body_json` 提前切好段落→句子→词token，每个token带 `lemma` 字段

---

### 2.6 svc-stats · 统计服务（P1实现）
#### 服务边界红线
> **绝对禁止写入任何业务数据**，只存聚合快照。原始数据通过内部接口拉取svc-srs/svc-read/svc-train的记录，不冗余存储。

| 功能模块 | 功能ID | 实现内容 | 依赖表 | 暴露接口 | 优先级 | 关联PRD |
|---|---|---|---|---|---|---|
| 今日概览 | STATS-01 | 新学数、复习数、正确率、连续天数 | 调svc-srs | `GET /stats/today` | P1 | FR-10 |
| 学习曲线 | STATS-02 | 累计学词、掌握度分布、记忆保持率 | 调svc-srs | `GET /stats/learning/curve` | P1 | FR-10 |
| 负荷预测 | STATS-03 | 未来7天到期量柱状图 | 调svc-srs | `GET /stats/load-forecast` | P1 | FR-10 |
| 阅读数据 | STATS-04 | 阅读篇数、生词率趋势、查词转化率 | 调svc-read、svc-srs | `GET /stats/reading` | P1 | FR-10 |
| 模型效果对比 | STATS-05 | P2实现：启用专属模型前后复习量/正确率变化 | 调svc-train、svc-srs | `GET /stats/model-effect` | P2 | FR-07 |
| 定时快照 | STATS-06 | 每天凌晨跑T+1聚合，存入 `daily_snapshots` | 内部定时任务 | - | P1 | - |

---

## 3. 服务间依赖拓扑

```mermaid
graph LR
    A[svc-user] -- "鉴权被所有服务依赖" --> B(svc-srs)
    A --> C(svc-read)
    A --> D(svc-word)
    A --> E(svc-train)
    A --> F(svc-stats)

    B -- "调compute算间隔" --> E
    B -- "拉全量复习记录训练" --> E
    B -- "批量查词元/词详情" --> D
    B -- "内部接口拉学习状态" --> B_side{svc-srs内部}

    C -- "批量查学习状态" --> B
    C -- "词元归一/取词详情" --> D
    C -- "加入生词本（公开接口）" --> B

    F -- "聚合内部接口" --> B
    F --> C
    F --> E
```

**关键依赖顺序（开发必须按这个顺序联调）**：
1. `svc-word` 最先跑通 → 2. `svc-user` → 3. `svc-train`（先硬编码参数）→ 4. `svc-srs` → 5. `svc-read` → 6. `svc-stats`（P1再做）

---

## 4. 开发阶段规划（两个工程师分工）

### 4.1 阶段划分（P0优先，总工期约10天）
| 阶段 | 工期 | 目标 | 交付物 |
|---|---|---|---|
| 阶段1：框架与Mock | 1-2天 | 所有服务启动成功，跨服务内部接口通，返回mock数据 | 6个服务的容器启动、交汇接口mock实现 |
| 阶段2：核心逻辑联调 | 3-5天 | 跑通**每日学习闭环**（抽词→学习→复习→算间隔）和**阅读前报告** | 端到端可跑通、无mock依赖 |
| 阶段3：细节完善 | 2-3天 | 补全P0剩余功能：画布标注、生词本、断点续学 | P0全功能可用 |

### 4.2 两个工程师分工（精确到服务与功能）
#### 工程师甲：A线（主流程）
> **负责服务**：`svc-user`、`svc-srs`、`svc-train`（P0只做冷参数）
> **核心交付**：每日学习复习主流程、FSRS调度、生词本
> **依赖B线的接口**：`svc-word` 的2个内部接口（`/internal/words/batch-refs`、`/internal/lemmas/batch`）

| 阶段 | 实现的功能 |
|---|---|
| 阶段1 | 搭svc-user/svc-srs/svc-train框架，svc-train硬编码冷参数，mock调svc-word的内部接口 |
| 阶段2 | USER-01~06、SRS-01~10、TRAIN-01~02 |
| 阶段3 | SRS-11（生词本）、SRS-12（连续天数）、SRS-15（给B线的内部接口） |

#### 工程师乙：B线（内容与阅读）
> **负责服务**：`svc-word`、`svc-read`
> **核心交付**：单词内容服务、阅读服务、画布标注
> **依赖A线的接口**：`svc-srs` 的 `/internal/words/state/batch`

| 阶段 | 实现的功能 |
|---|---|
| 阶段1 | 搭svc-word/svc-read框架，灌2000条高频词mock数据，mock调svc-srs的state-batch |
| 阶段2 | WORD-01~05、READ-01~03（阅读前报告） |
| 阶段3 | WORD-02（关系详情）、READ-04~07（画布、划词） |

### 4.3 交汇接口联调约定
两个工程师在阶段1必须**先把交汇接口的mock版本做出来**，然后阶段2逐步替换为真实实现：
| 交汇接口 | 提供方 | 调用方 | 要求 |
|---|---|---|---|
| `POST /internal/words/batch-refs` | B线（svc-word） | A线（svc-srs） | 返回固定mock数据即可 |
| `POST /internal/lemmas/batch` | B线（svc-word） | A线（svc-srs）、B线（svc-read） | 返回固定mock数据即可 |
| `POST /internal/words/state/batch` | A线（svc-srs） | B线（svc-read） | 返回固定mock数据即可 |
| `POST /internal/fsrs/compute` | A线（svc-train） | A线（svc-srs） | 硬编码冷参数跑 |

---

## 5. 联调与排查指南

### 5.1 内部接口调用规范
- 所有内部接口必须带 `X-Service: <caller-service-id>` 头（例：`X-Service: svc-srs`）
- 网关配置白名单（例：svc-read 只能调 svc-word 和 svc-srs 的内部接口）
- 所有时间统一用 **UTC毫秒精度**，返回给前端时再转本地时间

### 5.2 幂等性与乐观锁
- 所有写操作（POST/PUT）必须带 `Idempotency-Key: <uuid>` 头，服务端按「用户 × 路径 × 键」24小时去重
- 画布保存用 `canvas_version` 做乐观锁：前端传当前版本号，服务端如果版本不一致返回 `code=5001`，前端重新拉取最新版再提交

### 5.3 跨服务排查流程
1. 前端请求时带 `X-Request-Id: <uuid>`，**所有服务必须透传这个ID**
2. 发现问题后，按 `request_id` 查所有服务的日志（日志必须打印request_id）
3. 定位到哪个服务返回的错误，再调对应的内部接口看是否正常
4. 降级兜底：如果下游服务挂了，返回硬编码的兜底值（例：svc-train挂了，svc-srs返回3天间隔）

### 5.4 日志格式规范
```
[2026-12-11T03:20:15.123Z] [INFO] [req-abc123] [svc-srs] [SrsService.DrawWords] 抽词完成：user=u_000001, book=b_0001, count=15, breakdown=8/5/2
[2026-12-11T03:20:15.124Z] [ERROR] [req-abc123] [svc-srs] [SrsService.DrawWords] 下游svc-word不可用：HTTP 502, fallback to mock data
```

---

## 6. 工程规范

### 6.1 配置与部署
- 所有环境变量（DB_URL、JWT_SECRET、网关白名单、硬编码冷参数）用 `.env` 文件，禁止硬编码到代码
- 本地用 **Docker Compose** 跑：每个服务1个容器，每个数据库1个容器，网关1个容器
- 生产环境独立部署，每个服务单独镜像

### 6.2 数据库规范
- 所有表带 `created_at` / `updated_at` / `deleted_at`（软删）
- 所有查询必须加 `WHERE deleted_at IS NULL`
- 禁止跨服务直连数据库
- 索引必须按 `db-schema.md` 里的定义建，**禁止随意加索引**（影响写入性能）

### 6.3 单元测试覆盖要求（P0阶段）
| 服务 | 必须覆盖的核心逻辑 |
|---|---|
| svc-srs | 分层随机抽词规则（层抽空配额顺延、跨天去重）、复习评分→FSRS映射、生词率词元口径 |
| svc-train | 冷参数compute的输入→输出（硬编码参数的正确性） |
| svc-read | 生词率计算（词元去重逻辑、不同状态的词是否算生词） |

### 6.4 禁止事项
- ❌ 禁止跨服务直连数据库
- ❌ 禁止在单词服务写任何用户级数据
- ❌ 禁止在svc-srs硬编码FSRS间隔天数（必须调svc-train）
- ❌ 禁止在阅读服务内部写svc-srs的数据（生词本必须走公开接口）
- ❌ 禁止返回前端UTC时间（必须转本地时间）
- ❌ 禁止修改db-schema.md里定义的字段名/类型（如需修改必须改契约文档）

---

## 7. 附录

### 7.1 快速启动清单（每个服务最小可运行单元）
| 服务 | 必须创建的表 | 预置数据 | 启动命令 |
|---|---|---|---|
| svc-user | users、user_settings | 1个测试用户 | `go run main.go` / `npm start` |
| svc-word | words、word_inflections、word_relations、word_examples | 2000条CET4高频词 | 同上 |
| svc-srs | books、book_words、user_books、learning_states、review_records、new_word_records、sessions、notebook_entries、daily_draws、daily_draw_words | 1本CET4词书 | 同上 |
| svc-train | fsrs_params_universal | 1套通用冷参数 | 同上 |
| svc-read | articles、user_article_canvases | 5篇分级文章 | 同上 |
| svc-stats | daily_snapshots | 空（P1再建） | 同上 |

### 7.2 string_id 生成规则
- 格式：`{前缀}_{8位十六进制}`（例：`w_00000001`、`s_new_a1b2c3d4`）
- 生成方式：用雪花ID（Snowflake）转十六进制，或数据库自增ID转十六进制（固定8位，不足补0）
- 前缀必须统一：
  | 服务 | 前缀 |
  |---|---|
  | svc-user | `u_` |
  | svc-word | `w_`、`e_`（例句）、`r_`（关系） |
  | svc-srs | `b_`（词书）、`s_new_`/`s_review_`（会话） |
  | svc-read | `a_`（文章）、`ann_`（标注） |
  | svc-train | `p_universal_`/`p_u{user_id}_`（模型）、`run_`（训练任务） |

### 7.3 关键决策快照（已确认，禁止随意修改）
| 决策项 | 内容 | 关联文档 |
|---|---|---|
| 抽词规则 | 分层随机5:3:2，层抽空配额顺延，跨天去重 | PRD v1.0 R-07 |
| 首评进队 | 当天不复习，次日起进入FSRS队列 | PRD v1.0 R-08 |
| 生词率口径 | 词元去重（running→run），生词=未学/忘记的词 | PRD v1.0 R-06 |
| 个性化训练门槛 | 首次：≥300条/≥80词/≥14天；正式：≥1000条/≥200词/≥30天 | PRD v1.0 FR-07 |
| FSRS单一权威 | 只有svc-train能算间隔，svc-srs只存结果 | api-contract.md 第8节 |
| 画布乐观锁 | 用canvas_version做覆盖式写入 | api-contract.md 第5.2节 |

---

英语单词记忆 App · 后端开发手册 v1.0 · 2026-12-10
