# 英语单词记忆 App · 数据表设计

v1.0 · 2026-12-10

> 本文档与 [api-contract.md](computer:///workspace/api-contract.md) 对齐。**每个服务一个独立数据库**，不跨库 JOIN，服务间仅通过接口交换数据。
>
> 字段名一律 `snake_case`，主键 `bigint` + `varchar` 双轨：内部用自增 bigint 做主键，对外暴露 `string_id`（如 `u_000001`）避免枚举泄露。接口契约里的 `word_id / user_id / session_id` 等均对应此 string_id。

---

## 0. 全局约定

| 项 | 值 |
|---|---|
| 字符集 | `utf8mb4` |
| 排序规则 | `utf8mb4_unicode_ci` |
| JSON 列 | MySQL 8.0 `JSON` / PostgreSQL `jsonb`，按团队选型 |
| 审计列 | 每张表统一带 `created_at`、`updated_at`、`deleted_at`（软删，`NULL` = 未删） |
| 主键 | `id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY` |
| 对外 ID | `xxx_id VARCHAR(32) NOT NULL UNIQUE`（格式前缀 + 固定位十六进制，例 `w_00000001`） |
| 时间字段 | `DATETIME(3)`（毫秒精度），存储 UTC |
| 状态枚举 | `VARCHAR(16)`，在应用层校验，DB 层不做 ENUM（方便扩展） |

---

## 1. 用户服务库 `svc_user`

### 1.1 `users` 用户表

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | 内部主键 |
| user_id | VARCHAR(32) | UNIQUE NOT NULL | 对外 `u_000001` |
| email | VARCHAR(128) | UNIQUE NULL | 可空（匿名临时账号） |
| password_hash | VARCHAR(255) | NULL | bcrypt / argon2；匿名账号为空 |
| nickname | VARCHAR(32) | NULL | |
| created_at | DATETIME(3) | NOT NULL | |
| updated_at | DATETIME(3) | NOT NULL | |
| deleted_at | DATETIME(3) | NULL | |

索引：
| 索引 | 字段 | 类型 |
|---|---|---|
| uk_user_id | user_id | UNIQUE |
| uk_email | email | UNIQUE（忽略 NULL） |

### 1.2 `user_settings` 用户设置（一对一）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| user_id | VARCHAR(32) | UNIQUE NOT NULL | 关联 users.user_id |
| daily_new_word_target | TINYINT UNSIGNED | NOT NULL DEFAULT 20 | 范围 5–50，DB 层只存默认值 |
| current_book_id | VARCHAR(32) | NULL | SRS 侧的词书 ID；NULL = 未选 |
| auto_pop_confusion | TINYINT(1) | NOT NULL DEFAULT 1 | 是否自动弹辨析 |
| hint_enabled | TINYINT(1) | NOT NULL DEFAULT 1 | 拼写提示总开关 |
| hint_mode | VARCHAR(16) | NOT NULL DEFAULT 'full' | `full` / `pronounce_only` |
| created_at | DATETIME(3) | NOT NULL | |
| updated_at | DATETIME(3) | NOT NULL | |

### 1.3 `fsrs_models` FSRS 模型信息（每用户 0–2 行）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| user_id | VARCHAR(32) | NOT NULL | |
| model_id | VARCHAR(32) | UNIQUE NOT NULL | 例 `p_universal_v1` / `p_u000001_v3` |
| model_type | VARCHAR(16) | NOT NULL | `universal` / `personalized_beta` / `personalized` |
| is_active | TINYINT(1) | NOT NULL DEFAULT 0 | 当前是否启用 |
| readiness_snapshot | JSON | NULL | 训练时的四项指标快照 |
| loss_universal | DECIMAL(8,5) | NULL | 训练中心写入 |
| loss_personalized | DECIMAL(8,5) | NULL | |
| verdict | VARCHAR(8) | NULL | `better` / `worse` / `equal` |
| trained_at | DATETIME(3) | NULL | 训练完成时间 |
| activated_at | DATETIME(3) | NULL | 启用时间 |
| created_at | DATETIME(3) | NOT NULL | |
| updated_at | DATETIME(3) | NOT NULL | |

索引：`idx_user_id` ON (user_id)，`idx_user_active` ON (user_id, is_active)

---

## 2. 单词服务库 `svc_word`

### 2.1 `words` 词条主表

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| word_id | VARCHAR(32) | UNIQUE NOT NULL | `w_00000001` |
| spelling | VARCHAR(64) | NOT NULL | 原始拼写 |
| lemma | VARCHAR(64) | NOT NULL | 归一化词元，例 `running` → `run` |
| phonetic_us | VARCHAR(128) | NULL | |
| phonetic_uk | VARCHAR(128) | NULL | |
| audio_url_us | VARCHAR(512) | NULL | |
| audio_url_uk | VARCHAR(512) | NULL | |
| syllables | JSON | NULL | 数组，例 `["con","se","quence"]` |
| frequency_tier | TINYINT | NOT NULL | 1/2/3 |
| frequency_rank | INT UNSIGNED | NOT NULL DEFAULT 0 | 在词频表中的绝对排名 |
| part_of_speech | JSON | NOT NULL | 词性数组，例 `["v.","n."]` |
| gloss_cn | JSON | NOT NULL | 中文释义（按词性分组，含义项编号） |
| gloss_en_learner | JSON | NULL | 英文学习者释义 |
| created_at | DATETIME(3) | NOT NULL | |
| updated_at | DATETIME(3) | NOT NULL | |
| deleted_at | DATETIME(3) | NULL | |

索引：
| 索引 | 字段 | 类型 |
|---|---|---|
| uk_word_id | word_id | UNIQUE |
| uk_spelling | spelling | UNIQUE（正常单词唯一） |
| idx_lemma | lemma | 普通（一个 lemma 可能有多个拼写变体） |
| idx_freq_tier | frequency_tier | 普通 |
| idx_spelling_prefix | spelling(4) | 前缀索引（前缀搜索用） |

### 2.2 `word_inflections` 词形变化

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| word_id | VARCHAR(32) | NOT NULL | 指向 words.word_id |
| form | VARCHAR(64) | NOT NULL | 变化形式，例 `running` |
| inflection_type | VARCHAR(32) | NOT NULL | `present_participle` / `past` / `3rd_person` / `plural` / `comparative` / `superlative` ... |
| dialect | VARCHAR(8) | NULL | `us` / `uk` / NULL（通用） |

索引：`uk_word_form` ON (word_id, form) UNIQUE，`idx_form` ON (form)

> **关键点**：`idx_form` 让「用户输入 running → 反查 lemma = run」一步到位，比扫描 words 表的 lemma 列快得多。

### 2.3 `word_examples` 例句

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| example_id | VARCHAR(32) | UNIQUE NOT NULL | `e_0001` |
| word_id | VARCHAR(32) | NOT NULL | |
| text_en | VARCHAR(512) | NOT NULL | |
| text_cn | VARCHAR(512) | NULL | |
| source | VARCHAR(32) | NOT NULL DEFAULT 'builtin' | `builtin` / `word_dict` / `extracted` |
| is_primary | TINYINT(1) | NOT NULL DEFAULT 0 | 是否优先展示 |

索引：`idx_word_id` ON (word_id)

### 2.4 `word_relations` 词关系

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| relation_id | VARCHAR(32) | UNIQUE NOT NULL | |
| main_word_id | VARCHAR(32) | NOT NULL | 主词 |
| paired_word_id | VARCHAR(32) | NOT NULL | 关联词 |
| relation_type | VARCHAR(16) | NOT NULL | `synonym` / `antonym` / `similar_form` / `same_root` |
| is_confusable | TINYINT(1) | NOT NULL DEFAULT 0 | 是否属于"容易混"（用于弹层分组） |
| diff_tags | JSON | NULL | 数组，最多 3 个 |
| diff_explanation | VARCHAR(120) | NULL | 差异说明 ≤40 字（中文），DB 放 120 给空间 |
| pair_example_main | VARCHAR(256) | NULL | 主词例句 |
| pair_example_paired | VARCHAR(256) | NULL | 关联词例句 |
| sort_weight | TINYINT | NOT NULL DEFAULT 3 | 1–5 |
| review_status | VARCHAR(16) | NOT NULL DEFAULT 'published' | `draft` / `published` / `rejected` |
| created_at | DATETIME(3) | NOT NULL | |
| updated_at | DATETIME(3) | NOT NULL | |
| deleted_at | DATETIME(3) | NULL | |

索引：
| 索引 | 字段 | 类型 |
|---|---|---|
| uk_pair_type | main_word_id, paired_word_id, relation_type | UNIQUE |
| idx_main_type | main_word_id, relation_type, review_status | 普通 |
| idx_paired | paired_word_id | 普通 |

> `synonym` 和 `similar_form` 的行可能 `is_confusable = 1`，弹层里就把它们拉进「容易混淆」组；其他（`antonym`、`same_root`）`is_confusable = 0`，进对应分组。

---

## 3. 学习复习服务库 `svc_srs`

### 3.1 `books` 词书

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| book_id | VARCHAR(32) | UNIQUE NOT NULL | `b_0001` |
| title | VARCHAR(128) | NOT NULL | |
| target_exam | VARCHAR(32) | NULL | `cet4` / `cet6` / `kaoyan` / `ielts` / NULL（通用） |
| description | TEXT | NULL | |
| word_count | INT UNSIGNED | NOT NULL | 绑定词数（冗余，从 book_words 聚合） |
| status | VARCHAR(16) | NOT NULL DEFAULT 'active' | `active` / `disabled` |
| created_at | DATETIME(3) | NOT NULL | |
| updated_at | DATETIME(3) | NOT NULL | |

### 3.2 `book_words` 词书-词绑定

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| book_id | VARCHAR(32) | NOT NULL | |
| word_id | VARCHAR(32) | NOT NULL | 指向单词服务（应用层校验） |
| order_in_book | INT UNSIGNED | NOT NULL DEFAULT 0 | 词书中的顺序（浏览词表用，不是抽词用） |
| created_at | DATETIME(3) | NOT NULL | |

索引：
| 索引 | 字段 | 类型 |
|---|---|---|
| uk_book_word | book_id, word_id | UNIQUE |
| idx_word | word_id | 普通 |

### 3.3 `user_books` 用户加入的词书

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| user_id | VARCHAR(32) | NOT NULL | |
| book_id | VARCHAR(32) | NOT NULL | |
| is_current | TINYINT(1) | NOT NULL DEFAULT 0 | 当前词书（同一 user 只有一本为 1） |
| joined_at | DATETIME(3) | NOT NULL | |

索引：`uk_user_book` ON (user_id, book_id) UNIQUE，`idx_user_current` ON (user_id, is_current)

### 3.4 `daily_draws` 每日抽词记录

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| user_id | VARCHAR(32) | NOT NULL | |
| book_id | VARCHAR(32) | NOT NULL | |
| draw_date | DATE | NOT NULL | 抽词日期（本地日期，UTC 转） |
| rules_applied | VARCHAR(64) | NOT NULL | 例 `layered_532_fallback` |
| breakdown_high | TINYINT UNSIGNED | NOT NULL | 抽到的高频数 |
| breakdown_mid | TINYINT UNSIGNED | NOT NULL | |
| breakdown_low | TINYINT UNSIGNED | NOT NULL | |
| created_at | DATETIME(3) | NOT NULL | |

索引：`uk_user_date` ON (user_id, draw_date) UNIQUE

### 3.5 `daily_draw_words` 每日抽词明细

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| draw_id | BIGINT UNSIGNED | NOT NULL | 指向 daily_draws.id |
| word_id | VARCHAR(32) | NOT NULL | |
| tier_drawn | TINYINT | NOT NULL | 从哪一层抽到的 |

索引：`idx_draw_id` ON (draw_id)

### 3.6 `learning_states` 学习状态（**核心表**，每用户每词一行）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| user_id | VARCHAR(32) | NOT NULL | |
| word_id | VARCHAR(32) | NOT NULL | |
| status | VARCHAR(16) | NOT NULL DEFAULT 'unlearned' | `unlearned` / `learning` / `familiar` / `mastered` |
| is_in_current_book | TINYINT(1) | NOT NULL DEFAULT 0 | 当前词书内 |
| is_skipped | TINYINT(1) | NOT NULL DEFAULT 0 | 已跳过（不再抽到） |
| consecutive_correct_no_hint | SMALLINT | NOT NULL DEFAULT 0 | |
| total_hint_count | SMALLINT | NOT NULL DEFAULT 0 | |
| flag_confusable | TINYINT(1) | NOT NULL DEFAULT 0 | 用户标记「还是容易混」 |
| mastered_at | DATETIME(3) | NULL | |
| first_learned_at | DATETIME(3) | NULL | 首次进入学习回合 |
| last_reviewed_at | DATETIME(3) | NULL | |
| next_review_at | DATETIME(3) | NULL | 下次到期时间 |
| created_at | DATETIME(3) | NOT NULL | |
| updated_at | DATETIME(3) | NOT NULL | |

索引：
| 索引 | 字段 | 类型 |
|---|---|---|
| uk_user_word | user_id, word_id | UNIQUE |
| idx_user_next_review | user_id, next_review_at | 普通（复习队列扫描用） |
| idx_user_status | user_id, status | 普通 |

### 3.7 `review_records` 复习记录（**核心表**，每次评分一行）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| record_id | VARCHAR(32) | UNIQUE NOT NULL | |
| user_id | VARCHAR(32) | NOT NULL | |
| word_id | VARCHAR(32) | NOT NULL | |
| session_id | VARCHAR(32) | NULL | 来自哪个复习会话 |
| review_date | DATE | NOT NULL | 本地日期（防补录跨天） |
| previous_interval_days | INT | NOT NULL | 上次间隔（训练中心用） |
| previous_stability | DECIMAL(8,4) | NOT NULL | |
| previous_difficulty | DECIMAL(8,4) | NOT NULL | |
| rating | VARCHAR(8) | NOT NULL | `again` / `hard` / `good` / `easy` |
| used_hint | TINYINT(1) | NOT NULL DEFAULT 0 | |
| hint_level | VARCHAR(4) | NULL | `l1` / `l2` / `l3` |
| hint_count_this_word_session | TINYINT | NULL | 拼写题用了几次提示 |
| result_tag | VARCHAR(24) | NOT NULL | `independent_correct` / `hint_pass` / `failed` |
| fsrs_model_used | VARCHAR(32) | NOT NULL | 训练中心返回的 model_id |
| new_interval_days | INT | NOT NULL | |
| new_stability | DECIMAL(8,4) | NOT NULL | |
| new_difficulty | DECIMAL(8,4) | NOT NULL | |
| predicted_retrievability | DECIMAL(5,4) | NULL | 评分时刻的预测可回忆率 |
| reviewed_at | DATETIME(3) | NOT NULL | |

索引：
| 索引 | 字段 | 类型 |
|---|---|---|
| idx_user_word_time | user_id, word_id, reviewed_at | 普通 |
| idx_user_time | user_id, reviewed_at | 普通（训练中心拉全量用） |
| idx_session | session_id | 普通 |

### 3.8 `new_word_records` 新词自评记录（与复习记录分开，因为字段更少）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| user_id | VARCHAR(32) | NOT NULL | |
| word_id | VARCHAR(32) | NOT NULL | |
| session_id | VARCHAR(32) | NULL | |
| rating | VARCHAR(8) | NOT NULL | `again` / `hard` / `good` |
| used_confusion_popup | TINYINT(1) | NOT NULL DEFAULT 0 | |
| marked_pairs | JSON | NULL | 辨析弹层内的 paired_word_id + mark |
| draw_date | DATE | NOT NULL | 来自哪天的抽词 |
| created_at | DATETIME(3) | NOT NULL | |

索引：`idx_user_word` ON (user_id, word_id)

### 3.9 `sessions` 学习 / 复习会话

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| session_id | VARCHAR(32) | UNIQUE NOT NULL | `s_new_...` / `s_review_...` |
| user_id | VARCHAR(32) | NOT NULL | |
| mode | VARCHAR(8) | NOT NULL | `new` / `review` |
| book_id | VARCHAR(32) | NULL | 新模式；复习模式可能 NULL |
| status | VARCHAR(16) | NOT NULL DEFAULT 'active' | `active` / `completed` / `abandoned` |
| total_cards | INT UNSIGNED | NOT NULL | |
| done_cards | INT UNSIGNED | NOT NULL DEFAULT 0 | |
| resume_from | INT UNSIGNED | NOT NULL DEFAULT 0 | 断点位置 |
| started_at | DATETIME(3) | NOT NULL | |
| finished_at | DATETIME(3) | NULL | |

索引：`idx_user_status` ON (user_id, status, started_at)

### 3.10 `notebook_entries` 生词本

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| user_id | VARCHAR(32) | NOT NULL | |
| word_id | VARCHAR(32) | NOT NULL | |
| source | VARCHAR(24) | NOT NULL | `manual` / `learning_failed` / `reading_lookup` / `auto_unlearned` |
| source_ref | VARCHAR(32) | NULL | 来源引用：manual 为 NULL，reading_lookup 存 article_id |
| priority | TINYINT | NOT NULL DEFAULT 0 | 0 = 普通，1 = 置顶 |
| removed_at | DATETIME(3) | NULL | 移出时间（软删，方便统计"曾经加入过"） |
| added_at | DATETIME(3) | NOT NULL | |

索引：`uk_user_word_active` ON (user_id, word_id, removed_at) UNIQUE（一个用户同一词只能有一条未移除的），`idx_user_source` ON (user_id, source)

---

## 4. 阅读服务库 `svc_read`

### 4.1 `articles` 文章

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| article_id | VARCHAR(32) | UNIQUE NOT NULL | `a_0001` |
| title | VARCHAR(256) | NOT NULL | |
| author | VARCHAR(64) | NULL | |
| source | VARCHAR(64) | NULL | 来源站点 / 书籍 |
| difficulty_level | VARCHAR(16) | NULL | 运营预先打标（easy / moderate / challenging） |
| word_token_count | INT UNSIGNED | NOT NULL DEFAULT 0 | 全文分词后的词 token 数（冗余） |
| unique_lemma_count | INT UNSIGNED | NOT NULL DEFAULT 0 | 词元数（冗余） |
| body_json | JSON | NOT NULL | **按段落 → 句子 → 词 token 切好的结构**，见下方结构说明 |
| plain_text | MEDIUMTEXT | NOT NULL | 纯文本（导入时用） |
| published_at | DATE | NULL | 原文日期 |
| status | VARCHAR(16) | NOT NULL DEFAULT 'published' | `draft` / `published` |
| created_at | DATETIME(3) | NOT NULL | |
| updated_at | DATETIME(3) | NOT NULL | |
| deleted_at | DATETIME(3) | NULL | |

索引：`idx_status_level` ON (status, difficulty_level)

**body_json 结构示例**：
```jsonc
[
  {
    "para_idx": 0,
    "sentences": [
      {
        "sentence_idx": 0,
        "sentence_id": "a_0001_p0_s0",
        "text": "Running in the morning is healthy.",
        "tokens": [
          { "idx": 0, "text": "Running", "lemma": "run", "char_start": 0, "char_end": 6 },
          { "idx": 1, "text": "in",      "lemma": "in",  "char_start": 7, "char_end": 9 }
        ]
      }
    ]
  }
]
```
> 提前切好，画布标注的 range 直接引用 `para_idx + char_start/end`，不存绝对像素坐标。

### 4.2 `article_imports` 用户导入记录（P1）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| import_id | VARCHAR(32) | UNIQUE NOT NULL | |
| user_id | VARCHAR(32) | NOT NULL | |
| article_id | VARCHAR(32) | NULL | 入库后的 article_id |
| title | VARCHAR(256) | NULL | 用户填或自动生成 |
| plain_text | MEDIUMTEXT | NOT NULL | 原文 |
| status | VARCHAR(16) | NOT NULL DEFAULT 'pending' | `pending` / `parsed` / `failed` |
| created_at | DATETIME(3) | NOT NULL | |

### 4.3 `user_article_canvases` 画布状态（每用户每文章一行）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| user_id | VARCHAR(32) | NOT NULL | |
| article_id | VARCHAR(32) | NOT NULL | |
| viewport_zoom | DECIMAL(5,3) | NOT NULL DEFAULT 1.0 | |
| viewport_pan_x | DECIMAL(10,2) | NOT NULL DEFAULT 0 | |
| viewport_pan_y | DECIMAL(10,2) | NOT NULL DEFAULT 0 | |
| annotations | JSON | NOT NULL | 完整标注数组（PUT canvas 接口的入参直接存这里） |
| annotations_hidden | TINYINT(1) | NOT NULL DEFAULT 0 | |
| canvas_version | INT UNSIGNED | NOT NULL DEFAULT 1 | **乐观锁** |
| last_read_at | DATETIME(3) | NULL | 最后一次打开阅读时间（算阅读完成率用） |
| created_at | DATETIME(3) | NOT NULL | |
| updated_at | DATETIME(3) | NOT NULL | |

索引：`uk_user_article` ON (user_id, article_id) UNIQUE

### 4.4 `article_llm_splits` LLM 语法拆分缓存（P2）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| sentence_id | VARCHAR(64) | UNIQUE NOT NULL | article.body_json 里的 sentence_id |
| split_result | JSON | NOT NULL | 句子成分树 + 中文翻译 |
| model_used | VARCHAR(32) | NOT NULL | LLM 标识 |
| created_at | DATETIME(3) | NOT NULL | |

---

## 5. 训练中心服务库 `svc_train`

### 5.1 `fsrs_params_universal` 通用冷参数（**只有一行**）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | 固定 = 1 |
| params_version | VARCHAR(32) | UNIQUE NOT NULL | `p_universal_v1` |
| params_json | JSON | NOT NULL | FSRS 完整参数集（D, S-0, S-∞, 难度衰减等） |
| effective_from | DATETIME(3) | NOT NULL | 生效时间 |
| created_at | DATETIME(3) | NOT NULL | |

> P0 阶段只有这一张表，`POST /internal/fsrs/compute` 直接读它就行。

### 5.2 `fsrs_params_personalized` 专属参数（每用户最多一套当前的）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| user_id | VARCHAR(32) | NOT NULL | |
| params_version | VARCHAR(32) | UNIQUE NOT NULL | `p_u000001_v1` |
| params_json | JSON | NOT NULL | |
| training_run_id | BIGINT UNSIGNED | NOT NULL | 关联 training_runs |
| is_active | TINYINT(1) | NOT NULL DEFAULT 0 | |
| loss_against_universal | DECIMAL(8,5) | NOT NULL | 训练时留出验证的损失差 |
| verdict | VARCHAR(8) | NOT NULL | `better` / `worse` / `equal` |
| created_at | DATETIME(3) | NOT NULL | |

索引：`idx_user_active` ON (user_id, is_active)

### 5.3 `training_runs` 训练任务（每触发一次一行）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| run_id | VARCHAR(32) | UNIQUE NOT NULL | `run_...` |
| user_id | VARCHAR(32) | NOT NULL | |
| trigger_source | VARCHAR(16) | NOT NULL | `threshold_met` / `scheduled_retrain` / `manual` |
| status | VARCHAR(16) | NOT NULL DEFAULT 'pending' | `pending` / `running` / `completed` / `failed` / `aborted` |
| records_used | INT UNSIGNED | NULL | 本次训练用了多少条复习记录 |
| words_covered | INT UNSIGNED | NULL | |
| span_days | INT UNSIGNED | NULL | |
| loss_universal | DECIMAL(8,5) | NULL | 通用参数在留出集上的损失 |
| loss_personalized | DECIMAL(8,5) | NULL | 专属参数损失 |
| started_at | DATETIME(3) | NULL | |
| finished_at | DATETIME(3) | NULL | |
| error_message | VARCHAR(512) | NULL | |

索引：`idx_user_status` ON (user_id, status, started_at)

---

## 6. 统计服务库 `svc_stats`

统计服务**不冗余原始数据**（原始数据都在 svc_srs / svc_read / svc_train 里），只存**聚合快照**和**事件日志**。原始数据通过内部接口实时拉取。

### 6.1 `daily_snapshots` 每日聚合快照（每用户每天一行）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| user_id | VARCHAR(32) | NOT NULL | |
| snapshot_date | DATE | NOT NULL | |
| new_words_count | SMALLINT UNSIGNED | NOT NULL DEFAULT 0 | |
| new_words_completed | SMALLINT UNSIGNED | NOT NULL DEFAULT 0 | |
| review_count | INT UNSIGNED | NOT NULL DEFAULT 0 | |
| review_completed | INT UNSIGNED | NOT NULL DEFAULT 0 | |
| review_accuracy | DECIMAL(5,4) | NOT NULL DEFAULT 0 | 0–1，Good+Easy / 总数 |
| study_minutes | INT UNSIGNED | NOT NULL DEFAULT 0 | |
| streak_days | SMALLINT UNSIGNED | NOT NULL DEFAULT 0 | 当天结束后的连续天数 |
| article_count | SMALLINT UNSIGNED | NOT NULL DEFAULT 0 | |
| article_words_looked_up | INT UNSIGNED | NOT NULL DEFAULT 0 | |
| article_words_to_notebook | INT UNSIGNED | NOT NULL DEFAULT 0 | |
| model_used | VARCHAR(32) | NULL | 当天用的 FSRS model_id |
| created_at | DATETIME(3) | NOT NULL | |

索引：`uk_user_date` ON (user_id, snapshot_date) UNIQUE

> 每天凌晨用 T+1 的数据聚合，跑失败了可以重跑。

### 6.2 `load_forecasts` 复习负荷预测（每用户每天快照 + 7 天预测）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| user_id | VARCHAR(32) | NOT NULL | |
| forecast_date | DATE | NOT NULL | 预测生成日期 |
| day_0 | INT UNSIGNED | NOT NULL DEFAULT 0 | 当日到期 |
| day_1 | INT UNSIGNED | NOT NULL DEFAULT 0 | |
| day_2 | INT UNSIGNED | NOT NULL DEFAULT 0 | |
| day_3 | INT UNSIGNED | NOT NULL DEFAULT 0 | |
| day_4 | INT UNSIGNED | NOT NULL DEFAULT 0 | |
| day_5 | INT UNSIGNED | NOT NULL DEFAULT 0 | |
| day_6 | INT UNSIGNED | NOT NULL DEFAULT 0 | |
| created_at | DATETIME(3) | NOT NULL | |

索引：`idx_user_date` ON (user_id, forecast_date)

### 6.3 `model_effect_snapshots` 模型效果对比（P2）

| 列 | 类型 | 约束 | 说明 |
|---|---|---|---|
| id | BIGINT UNSIGNED | PK | |
| user_id | VARCHAR(32) | NOT NULL | |
| before_model_id | VARCHAR(32) | NOT NULL | 切换前 |
| after_model_id | VARCHAR(32) | NOT NULL | 切换后 |
| compare_window_days | SMALLINT UNSIGNED | NOT NULL | 各自观察窗口，例 14 天 |
| before_avg_reviews_per_day | DECIMAL(8,2) | NOT NULL | |
| after_avg_reviews_per_day | DECIMAL(8,2) | NOT NULL | |
| before_accuracy | DECIMAL(5,4) | NOT NULL | |
| after_accuracy | DECIMAL(5,4) | NOT NULL | |
| generated_at | DATETIME(3) | NOT NULL | |

索引：`idx_user` ON (user_id)

---

## 7. 跨服务引用关系图

```
svc_user                              svc_word
  │                                      │
  │ user_id (string_id)                  │ word_id (string_id)
  │                                      │
  ▼                                      ▼
svc_srs  ── 内部接口 ──▶ svc_word        svc_read  ── 内部接口 ──▶ svc_word
  │                              词元归一                    词元归一
  │ learning_states.word_id                                       │
  │ review_records.word_id                                        │
  │                                                               │
  ├───────────────────── 内部接口 ───────────────────────────────▶ svc_srs
  │                              查学习状态 / 加入生词本
  │
  ├───────────────────── 内部接口 ───────────────────────────────▶ svc_train
  │                              计算 FSRS 间隔
  │
  │                              svc_train
  │                              内部接口（拉全量）
  │                                      │
  └──────────────────────────────────────┘

svc_stats
  ├── 内部接口拉 svc_srs 聚合
  ├── 内部接口拉 svc_read 聚合
  └── 内部接口拉 svc_train 聚合
```

**没有任何数据库层直接连接**。全部走 HTTP + `X-Service` 内部白名单。

---

## 8. P0 落地必须创建的表（开工对照）

| 服务 | 必须创建 |
|---|---|
| svc_user | users, user_settings |
| svc_word | words, word_inflections, word_examples, word_relations |
| svc_srs | books, book_words, user_books, learning_states, review_records, new_word_records, sessions, notebook_entries |
| svc_train | **fsrs_params_universal**（P0 只用这一张，硬编码也行） |
| svc_read | articles, user_article_canvases |
| svc_stats | 先建 daily_snapshots，P1 再补其他 |

---

## 9. 索引性能注意事项

1. **`svc_srs.learning_states.idx_user_next_review`** 是复习队列扫描的核心索引，必须覆盖；在用户量上来后，`user_id + next_review_at` 的联合索引走范围查询。
2. **`svc_srs.review_records.idx_user_time`** 训练中心拉全量记录用，必须包含 `reviewed_at`。
3. **`svc_word.word_inflections.idx_form`** 查词元的必经路径，别漏。
4. **`svc_read.articles.body_json`** 是完整 JSON 树，不要在上面建生成列索引，阅读服务只整块读，不做 JSON 内部查询。
5. **跨服务不做外键约束**，原因：服务独立部署 + 独立演进；应用层负责校验（SRS 抽词前先校验 word_id 在单词服务里存在）。

---

英语单词记忆 App · 数据表设计 v1.0 · 2026-12-10
