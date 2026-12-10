# 英语单词记忆 App · 跨服务接口契约

v1.0 · 2026-12-10

> 本文档是唯一权威契约。凡与 PRD 冲突之处，以 PRD 定义的业务语义为准、本文档定义的字段与格式为准。

---

## 0. 全局约定

### 0.1 协议与格式
| 项 | 值 |
|---|---|
| 传输协议 | HTTP/1.1 或 HTTP/2，POST / GET / PUT / DELETE |
| 数据格式 | JSON（`Content-Type: application/json`） |
| 字符编码 | UTF-8 |
| 时间格式 | ISO 8601，UTC，毫秒精度，例：`2026-12-11T03:20:15.123Z` |
| 数值 | JSON number，**禁止**用字符串传数字 |
| 布尔 | JSON boolean，`true` / `false` |
| 枚举值 | 固定字符串，大小写敏感，见各接口 |

### 0.2 鉴权
- 所有需要用户身份的接口，请求头携带 `Authorization: Bearer <token>`
- 所有内部服务间调用，请求头携带 `X-Service: <caller-service-name>`，服务网关注册白名单校验，用户可省（内部调度场景）
- 用户服务是唯一颁发 token 的地方；其他服务验签或调用户服务公开接口校验

### 0.3 统一响应
```json
{
  "code": 0,          // 0 = 成功；非 0 为业务错误码（见 0.5）
  "message": "ok",    // 可读描述
  "data": {}          // 业务 payload；错误时可为 null
}
```
HTTP 状态码与 `code` 的关系：
| HTTP | code 范围 | 含义 |
|---|---|---|
| 200 | 0 | 成功 |
| 400 | 1xxxx | 参数错误 |
| 401 | 2xxxx | 未鉴权 / token 无效 |
| 403 | 3xxxx | 无权限 |
| 404 | 4xxxx | 资源不存在 |
| 409 | 5xxxx | 冲突（幂等键重复、状态不允许变更） |
| 500 | 9xxxx | 服务内部错误 |

### 0.4 分页
统一用 **offset + limit**（P0 阶段够用；数据量大后可升级 cursor）：
```
GET /path?offset=0&limit=20
```
响应里的 data 追加两个字段：
```json
{
  "list": [],
  "offset": 0,
  "limit": 20,
  "has_more": true,
  "total": 137
}
```
`limit` 最大 100，服务端强制截断。

### 0.5 错误码（节选）
| code | 含义 |
|---|---|
| 0 | 成功 |
| 1001 | 参数缺失 |
| 1002 | 参数格式错误 |
| 1003 | 枚举值不合法 |
| 2001 | token 缺失 |
| 2002 | token 无效 / 过期 |
| 4001 | 资源不存在 |
| 5001 | 幂等键冲突 |
| 5002 | 状态不允许当前操作 |
| 9001 | 下游服务不可用 |
| 9002 | 内部计算失败 |

### 0.6 幂等性
- 所有写操作的 POST / PUT：调用方必须在请求头带 `Idempotency-Key: <uuid>`，服务端对"用户 × 路径 × 键"做 24 小时去重；同键重放返回首次结果
- 读操作天然幂等，不需要

---

## 1. 公共结构体（跨服务复用）

下面这些结构体会在多个服务的接口里出现，字段名、类型、含义必须保持一致。

### 1.1 WordRef · 单词简版引用
```jsonc
{
  "word_id": "string",          // 单词服务主键；全局唯一，例 "w_0001a2b3"
  "lemma": "string",            // 词元（归一化后），例 running → lemma = "run"
  "spelling": "string",         // 原始拼写
  "phonetic_us": "string",      // 美音标（IPA）
  "phonetic_uk": "string",      // 英音标
  "pos": ["string"],            // 词性数组，例 ["n.", "v."]
  "gloss_short": "string",      // 中文简释（展示用，≤30 字）
  "frequency_tier": 1 | 2 | 3   // 词频分层：1 高频 / 2 中频 / 3 低频
}
```

### 1.2 LearningState · 学习状态
```jsonc
{
  "word_id": "string",
  "status": "unlearned" | "learning" | "familiar" | "mastered",
  "consecutive_correct_no_hint": 0,   // 连续无提示答对次数
  "total_hint_count": 0,              // 累计提示次数
  "last_result": null | "independent_correct" | "hint_pass" | "failed",
  "last_reviewed_at": null | "ISO8601",
  "next_review_at": null | "ISO8601",  // 当前排期到期时间
  "review_count": 0,                  // 累计复习次数
  "is_flagged_confusable": false       // 用户标记「还是容易混」
}
```

### 1.3 FSRSInterval · FSRS 调度结果
```jsonc
{
  "interval_days": 12,                // 下次间隔（天），可能为 0（同一天）
  "next_review_at": "ISO8601",
  "stability": 3.4,                   // 新稳定度
  "difficulty": 5.8,                  // 新难度
  "retrievability": 0.87              // 预计记住概率 0–1
}
```

### 1.4 NotebookSource · 生词本来源
固定枚举：`"manual"` | `"learning_failed"` | `"reading_lookup"` | `"auto_unlearned"`

### 1.5 Error · 错误对象
业务错误发生时，`data` 可带更细粒度：
```jsonc
{
  "code": 5002,
  "message": "当前词书不存在或已停用",
  "data": { "valid_book_ids": ["b_001", "b_005"] }
}
```

---

## 2. 服务一 · 用户服务

### 2.1 前端公开接口

| Method | Path | 鉴权 | 说明 |
|---|---|---|---|
| POST | `/auth/register` | 否 | 注册（邮箱 + 密码；也支持匿名临时账号） |
| POST | `/auth/login` | 否 | 登录，返回 access_token + user_id |
| GET  | `/me` | 是 | 当前用户基本信息 |
| GET  | `/me/settings` | 是 | 全局设置 |
| PUT  | `/me/settings` | 是 | 更新设置（部分字段可 patch） |
| GET  | `/me/model-status` | 是 | FSRS 模型状态（通用 / Beta / 专属 + 训练进度） |

#### POST /auth/register
入参：
```jsonc
{ "email": "a@b.com", "password": "string" }
```
返回 data：
```jsonc
{ "user_id": "u_0001", "access_token": "string", "expires_at": "ISO8601" }
```

#### GET /me/settings 返回
```jsonc
{
  "daily_new_word_target": 20,        // 5–50
  "current_book_id": "b_001" | null,
  "auto_pop_confusion": true,         // 新词学习时自动弹辨析
  "hint_enabled": true,               // 拼写提示开关
  "hint_mode": "full" | "pronounce_only"
}
```

#### GET /me/model-status 返回
```jsonc
{
  "current_model": "universal" | "personalized_beta" | "personalized",
  "training_readiness": 72,           // 0–100
  "readiness_detail": {
    "review_records": 412, "required_records": 300,
    "covered_words": 127, "required_words": 80,
    "span_days": 16, "required_days": 14,
    "diversity": "ok"
  },
  "estimated_days_to_next_training": 0,   // 满足门槛后 = 0
  "last_trained_at": null | "ISO8601"
}
```

---

## 3. 服务二 · 单词服务

### 3.1 前端公开接口

| Method | Path | 鉴权 | 说明 |
|---|---|---|---|
| GET | `/words?keyword=running` | 否 | 搜索（拼写 / 前缀 / 模糊），返回 WordRef 列表 |
| GET | `/words/{word_id}` | 否 | 单词详情（完整） |
| GET | `/words/{word_id}/relations` | 否 | 所有关系（分组：同义 / 反义 / 形近 / 派生） |
| GET | `/lemmas/{spelling}` | 否 | 词元归一（返回 lemma + word_id） |
| POST | `/words/batch` | 否 | 批量取 WordRef（入参 `{"word_ids": ["w_...", ...]}`，上限 100） |

### 3.2 内部接口（被 SRS、阅读、训练中心调用）

| Method | Path | 说明 |
|---|---|---|
| GET  | `/internal/lemmas/{spelling}` | 同上，内部调用（带 `X-Service` 头） |
| POST | `/internal/lemmas/batch` | 批量词元归一，入参 `{"spellings": ["running","ran",...]}，返回 `{"running": {"lemma":"run","word_id":"w_001"}, ...}` |
| POST | `/internal/words/batch-refs` | 批量取 WordRef（入参同上，返回 WordRef map） |
| POST | `/internal/words/{word_id}/frequency-tier` | 取某词频分层（1/2/3） |

#### GET /words/{word_id} 返回
```jsonc
{
  "word_id": "w_001",
  "spelling": "run",
  "phonetic_us": "/rʌn/",
  "phonetic_uk": "/rʌn/",
  "audio_url_us": "https://...mp3",
  "audio_url_uk": "https://...mp3",
  "syllables": ["run"],
  "pos": ["v.", "n."],
  "gloss_cn": [
    { "pos": "v.", "senses": [{"n":1,"text":"跑；运行"},{"n":2,"text":"经营"}] },
    { "pos": "n.", "senses": [{"n":1,"text":"奔跑；一段路程"}] }
  ],
  "gloss_en_learner": [
    { "pos": "v.", "text": "to move using your legs, going faster than walking" }
  ],
  "inflections": [
    { "form": "running", "type": "present_participle" },
    { "form": "ran",     "type": "past" },
    { "form": "runs",    "type": "3rd_person" }
  ],
  "lemma": "run",
  "frequency_tier": 1,
  "examples": [
    { "example_id": "e_01", "text": "He runs every morning.", "cn": "他每天早晨跑步。", "source": "user_dict" }
  ]
}
```

#### GET /words/{word_id}/relations 返回
```jsonc
{
  "word_id": "w_001",
  "groups": {
    "synonym": [ ... ConfusionPair ... ],
    "antonym": [ ... SimpleRelation ... ],
    "similar_form": [ ... ConfusionPair ... ],
    "derivative": [
      { "word_id": "w_100", "spelling": "runner", "gloss_short": "n. 跑步的人" },
      { "word_id": "w_101", "spelling": "running", "gloss_short": "adj. 奔跑的" }
    ]
  }
}
```

ConfusionPair（用于同义辨析 / 形近易混）：
```jsonc
{
  "word_id": "w_002",
  "spelling": "effect",
  "gloss_short": "n. 效果；v. 实现",
  "diff_tags": ["词性", "拼写差异", "使用场景"],
  "diff_explanation": "affect 是动词「影响」；effect 作名词时指「效果」",
  "pair_examples": {
    "main_word": "The noise affected my sleep.",
    "paired_word": "The noise had a bad effect on my sleep."
  }
}
```

SimpleRelation（反义 / 派生）：
```jsonc
{ "word_id": "w_999", "spelling": "stop", "gloss_short": "v. 停止" }
```

---

## 4. 服务三 · 学习复习服务（SRS）

### 4.1 前端公开接口

| Method | Path | 鉴权 | 说明 |
|---|---|---|---|
| GET  | `/books` | 是 | 词书列表（含进度、三层剩余分布） |
| GET  | `/books/{book_id}` | 是 | 词书详情 |
| POST | `/books/{book_id}/join` | 是 | 加入词书；若已有"当前词书"，请求带 `make_current: true` 才切换 |
| PUT  | `/books/current` | 是 | 切换当前词书（body: `{ "book_id": "..." }`） |
| POST | `/daily/draw` | 是 | **分层随机抽词**；入参可选 `override_count: 5`；返回当日新词包 |
| POST | `/words/{word_id}/skip` | 是 | 标记跳过（不再抽到） |
| GET  | `/today/tasks` | 是 | 今日任务队列拆分 + 总览 |
| POST | `/sessions/new/start` | 是 | 开始 / 继续**新词学习会话**；返回卡片流 + session_id |
| POST | `/sessions/new/{session_id}/submit` | 是 | 提交一张新词卡自评 |
| POST | `/sessions/new/{session_id}/skip-card` | 是 | 会话内跳过当前卡 |
| POST | `/sessions/new/{session_id}/finish` | 是 | 主动结束会话 |
| POST | `/sessions/review/start` | 是 | 开始 / 继续**复习会话** |
| POST | `/sessions/review/{session_id}/submit` | 是 | 提交一张复习卡评分 |
| POST | `/sessions/review/{session_id}/finish` | 是 | 结束复习会话 |
| GET  | `/words/{word_id}/state` | 是 | 某词的 LearningState |
| POST | `/notebook/add` | 是 | 加入生词本（body: `{ "word_id": "...", "source": "reading_lookup" }`） |
| POST | `/notebook/remove` | 是 | 移出生词本 |
| GET  | `/notebook` | 是 | 生词本列表（可按 source / status 筛选） |
| POST | `/notebook/batch-review` | 是 | 批量加入复习队列 |

### 4.2 内部接口（被阅读、训练中心、统计调用）

| Method | Path | 说明 |
|---|---|---|
| POST | `/internal/words/state/batch` | 批量取 LearningState，入参 `{"word_ids": ["w_...",...]}`；阅读服务计算生词率时调这个 |
| POST | `/internal/records/review/batch` | 训练中心拉全量复习记录（入参 `{"user_id":"...","since":"ISO8601"}`） |
| POST | `/internal/reviews/upsert` | 训练中心回写专属模型调度结果（SRS 主服务作为权威入口，训练中心只建议） |
| POST | `/internal/notebook/added` | 阅读服务加入生词本后通知 |

#### POST `/daily/draw` 请求与返回
入参（可选字段）：
```jsonc
{ "override_count": 15 }
```
返回：
```jsonc
{
  "drawn_count": 15,
  "breakdown": { "high": 8, "mid": 5, "low": 2 },
  "words": [ /* WordRef 列表，15 个 */ ],
  "rules_applied": "layered_532_fallback_to_previous_layer"
}
```
> 注意：`words` 只有简版 WordRef，详情在会话开始时再取。

#### GET `/today/tasks` 返回
```jsonc
{
  "backlog_count": 12,                  // 积压（超期）
  "due_today": 48,
  "new_word_target": 20,
  "new_word_actual": 12,                // 复习积压被自动压缩后的值
  "is_reduced_due_to_backlog": true,
  "tomorrow_estimate": 55,
  "completion": 0.0,                    // 0–1
  "groups": {
    "yesterday_failed": { "count": 3, "priority": 1 },
    "due_review":       { "count": 45, "priority": 2 },
    "new_words":        { "count": 12, "priority": 3 }
  }
}
```

#### POST `/sessions/new/start` 返回
```jsonc
{
  "session_id": "s_new_...",
  "mode": "new",
  "cards": [
    {
      "card_index": 0,
      "word_id": "w_001",
      // 这里带完整详情，由 SRS 内部从单词服务拿到再拼好
    }
  ],
  "total": 15,
  "resume_from_index": 0,
  "break_prompt": "明日预计复习 55 个"
}
```

#### POST `/sessions/new/{session_id}/submit` 入参
```jsonc
{
  "word_id": "w_001",
  "rating": "again" | "hard" | "good",   // 新词自评映射 FSRS
  "used_confusion_popup": true,
  "confusion_marks": [
    { "paired_word_id": "w_002", "mark": "cleared" | "still_confusable" }
  ]
}
```
> 新词自评没有 Easy 档（PRD 定义），只有 Again / Hard / Good。

#### POST `/sessions/review/{session_id}/submit` 入参
```jsonc
{
  "word_id": "w_001",
  "rating": "again" | "hard" | "good" | "easy",
  "hint_level_used": null | "l1" | "l2" | "l3",
  "confusion_mark": null | "cleared" | "still_confusable"
}
```
返回 data：
```jsonc
{
  "fsrs": { /* FSRSInterval */ },
  "display_interval_label": "3 天后",
  "card_idx_in_session": 7,
  "total_in_session": 45
}
```

#### POST `/internal/words/state/batch` 入参与返回
```jsonc
// 请求
{ "word_ids": ["w_001","w_002",...], "user_id": "u_0001" }
// 返回
{ "w_001": { /* LearningState */ }, "w_002": { /* LearningState */ } }
```

---

## 5. 服务四 · 阅读服务

### 5.1 前端公开接口

| Method | Path | 鉴权 | 说明 |
|---|---|---|---|
| GET  | `/articles?sort=suitability` | 是 | 文章列表（生词率徽章） |
| GET  | `/articles/{article_id}` | 是 | 文章详情（含段落、句子索引） |
| GET  | `/articles/{article_id}/pre-report` | 是 | **阅读前报告** |
| GET  | `/articles/{article_id}/canvas` | 是 | 当前用户的画布状态（标注 + 视图） |
| PUT  | `/articles/{article_id}/canvas` | 是 | **保存画布**（整个标注对象覆盖式写入） |
| POST | `/articles/{article_id}/annotations/hide` | 是 | 隐藏 / 显示标注层（设置标记，画布内容不删） |
| POST | `/articles/{article_id}/word-lookup` | 是 | **划词查询**（入参 `{ "spelling": "running" }`） |
| POST | `/articles/analyze` | 是 | 实时生词率（入参 `{ "article_text": "..." }`，供文章导入时用） |
| POST | `/articles/import` | 是 | 粘贴导入（P1） |
| POST | `/articles/{article_id}/llm-split/{sentence_id}` | 是 | LLM 语法拆分（P2） |

### 5.2 内部接口

| Method | Path | 说明 |
|---|---|---|
| （无） | | 阅读服务**不**暴露内部接口给其他服务；通过调用单词服务和 SRS 的内部接口获取数据 |

#### GET `/articles/{article_id}/pre-report` 返回
```jsonc
{
  "article_id": "a_001",
  "total_word_tokens": 312,
  "unique_lemmas": 218,
  "unique_new_lemmas": 11,          // 生词数（按词元去重）
  "new_word_rate": 0.050,            // 0–1，这里 5.0%
  "difficulty_badge": "moderate",     // easy / moderate / challenging / hard
  "preview_words": [ /* WordRef 列表，最多 15 个 */ ],
  "estimate_reading_minutes": 8
}
```

#### POST `/articles/{article_id}/canvas` 入参
```jsonc
{
  "article_id": "a_001",
  "viewport": { "zoom": 1.0, "pan_x": 0, "pan_y": 0 },
  "annotations": [
    {
      "annotation_id": "ann_001",
      "type": "highlight" | "underline" | "circle" | "note" | "line" | "brush",
      "color": "#FFD54F",
      "range": { "para": 2, "char_start": 10, "char_end": 25 },   // 对正文位置的引用
      "note_text": null | "string",
      "freehand_path": null | [ { "x": 120.5, "y": 340.1 }, ... ]
    }
  ],
  "updated_at": "ISO8601"     // 前端传当前版本时间；服务端做乐观锁，冲突返回 5001
}
```
返回 data：
```jsonc
{ "saved": true, "server_version_at": "ISO8601" }
```

#### POST `/articles/{article_id}/word-lookup` 入参与返回
```jsonc
// 请求
{ "spelling": "running", "position_hint": { "para": 2, "char": 10 } }
// 返回
{
  "lemma": "run",
  "word_ref": { /* WordRef */ },
  "is_new_word_for_user": true,   // 是否生词
  "learning_state": { /* LearningState | null */ },
  "quick_meaning_cn": "v. 跑；运行",
  "actions_hint": ["add_to_notebook", "open_full_detail"]
}
```

---

## 6. 服务五 · 训练中心服务（P2）

### 6.1 对外接口

| Method | Path | 鉴权 | 说明 |
|---|---|---|---|
| GET  | `/internal/fsrs/params/universal` | X-Service | 获取冷参数集 |
| POST | `/internal/fsrs/compute` | X-Service | **计算下次间隔**（SRS 每次评分后调用） |
| GET  | `/training/readiness` | 是 | 用户侧数据准备度（与用户服务 `/me/model-status` 内容一致，谁来取都行） |
| POST | `/training/trigger` | 是 | 满足门槛后手动触发（或系统自动） |
| GET  | `/training/status` | 是 | 训练进度 / 验证结果 |
| POST | `/model/activate` | 是 | 启用专属模型 |
| POST | `/model/rollback` | 是 | 回退到通用 |
| POST | `/training/internal/retrain` | X-Service | SRS 通知训练中心「该重训了」（数据 +30% 或 30 天） |

#### POST `/internal/fsrs/compute` 入参与返回
```jsonc
// 请求（SRS 每次复习评分后调用）
{
  "user_id": "u_0001",
  "word_id": "w_001",
  "current": {
    "interval_days": 2,
    "stability": 1.2,
    "difficulty": 5.0,
    "retrievability": 0.72,
    "last_review_at": "ISO8601"
  },
  "rating": "again" | "hard" | "good" | "easy",
  "used_hint": false,
  "hint_level": null | "l1" | "l2" | "l3"
}
// 返回
{ /* FSRSInterval */,
  "model_used": "universal" | "personalized",
  "params_version": "p_universal_v1" | "p_u0001_v3"
}
```

> 训练中心可能回退到通用模型（专属模型验证失败或尚未生成），`model_used` 告诉 SRS 本次到底用了哪套参数。

#### GET `/training/status` 返回
```jsonc
{
  "phase": "idle" | "training" | "ready_to_activate" | "active" | "rollback_requested",
  "progress_percent": 0,
  "loss_universal": 0.231,
  "loss_personalized": 0.198,
  "verdict": "better" | "worse" | "equal",
  "message_to_user": "专属模型预测误差比通用低 14%，可以启用"
}
```

---

## 7. 服务六 · 统计服务（P1）

### 7.1 前端公开接口

| Method | Path | 鉴权 | 说明 |
|---|---|---|---|
| GET  | `/stats/today` | 是 | 今日概览 |
| GET  | `/stats/learning/curve?range=30d` | 是 | 长期学习曲线 |
| GET  | `/stats/load-forecast?days=7` | 是 | 复习负荷预测 |
| GET  | `/stats/reading?range=30d` | 是 | 阅读数据 |
| GET  | `/stats/model-effect` | 是 | 模型效果对比（P2） |

### 7.2 内部接口
无。统计服务通过 SRS / 阅读 / 训练中心的内部接口拉原始数据，定时快照存入自己的聚合表。

---

## 8. 核心调用链路（对齐用）

### 8.1 每日学习主线
```
前端 ──GET /today/tasks──▶ SRS
前端 ──POST /sessions/new/start──▶ SRS ──POST /internal/words/batch-refs──▶ 单词服务
前端 ──POST /sessions/new/{id}/submit──▶ SRS
                                              SRS 写入学习记录
                                              （新词当天不排复习，无需调训练中心）

前端 ──POST /sessions/review/{id}/submit──▶ SRS ──POST /internal/fsrs/compute──▶ 训练中心
                                              训练中心返回 FSRSInterval
                                              SRS 写入复习记录 + 更新下次到期
```

### 8.2 阅读主线
```
前端 ──GET /articles/{id}/pre-report──▶ 阅读服务
                                          阅读服务遍历文章词元
                                          ──POST /internal/lemmas/batch──▶ 单词服务
                                          ──POST /internal/words/state/batch──▶ SRS
                                          阅读服务自己算生词率

前端 ──POST /articles/{id}/word-lookup──▶ 阅读服务 ──GET /lemmas/{spelling}──▶ 单词服务
                                                    ──GET /words/{word_id}/state──▶ SRS

前端 ──POST /notebook/add──▶ SRS（阅读加入生词本走 SRS 公开接口，避免内部耦合）
```

### 8.3 训练中心拉数据重训
```
训练中心 ──POST /internal/records/review/batch──▶ SRS（拉全量复习记录）
训练中心 ──POST /internal/fsrs/params/universal──▶ 自身
训练中心 ──POST /training/trigger 完成后──▶ 用户服务 更新 model-status
```

---

## 9. P0 最低落地接口清单（开工对齐用）

下面这些是**开工前必须实现**的；两个工程师先把这些跑通，P0 就能整体联调。

| 服务 | 必须实现 |
|---|---|
| 用户 | `POST /auth/*`, `GET/PUT /me/settings` |
| 单词 | `GET /words/{id}`, `GET /words/{id}/relations`, `GET /lemmas/{s}`, `POST /words/batch`, `POST /internal/lemmas/batch`, `POST /internal/words/batch-refs` |
| SRS | `GET/POST /books/*`, `POST /daily/draw`, `GET /today/tasks`, 新学会话 3 个、复习会话 3 个、`POST /internal/words/state/batch` |
| 训练中心 | 只实现 `POST /internal/fsrs/compute`，内部用硬编码冷参数（训练逻辑 P2 再做） |
| 阅读 | `GET /articles/{id}`, `GET /articles/{id}/pre-report`, `GET/PUT /articles/{id}/canvas`, `POST /articles/{id}/word-lookup` |
| 统计 | 暂不实现（先返回假数据占位） |

---

## 10. 附录 · 枚举值速查

| 字段 | 可选值 |
|---|---|
| LearningState.status | `unlearned` / `learning` / `familiar` / `mastered` |
| 自评 / 复习评分 | 新词：`again` / `hard` / `good`；复习：`again` / `hard` / `good` / `easy` |
| hint_level_used | `null` / `l1` / `l2` / `l3` |
| NotebookSource | `manual` / `learning_failed` / `reading_lookup` / `auto_unlearned` |
| model | `universal` / `personalized_beta` / `personalized` |
| difficulty_badge | `easy` / `moderate` / `challenging` / `hard` |
| frequency_tier | `1`（高频前 50%）/ `2`（50–85%）/ `3`（85–100%） |

---

英语单词记忆 App · 接口契约 v1.0 · 2026-12-10
