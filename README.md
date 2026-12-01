# HyPaper

<p align="center">
  <a href="https://github.com/Invalid-Team/HyPaper/stargazers"><img src="https://img.shields.io/github/stars/Invalid-Team/HyPaper?style=flat-square&logo=github&label=stars" alt="GitHub stars"></a>
  <a href="https://github.com/Invalid-Team/HyPaper/network/members"><img src="https://img.shields.io/github/forks/Invalid-Team/HyPaper?style=flat-square&logo=github&label=forks" alt="GitHub forks"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-lightgrey?style=flat-square" alt="License">
</a>

HyPaper 是一套面向科研和学术写作的 Skills。从选题和文献综述，到实验设计、论文起草、科研绘图和投稿前检查，可以按当前任务调用其中一个技能。

[English README](README.en.md) · [中文技能索引](skills/README.zh-CN.md) · [English skill index](skills/README.md)

## 快速开始
直接把本仓库的地址丢给你的 AI，让它帮你安装这个 skill 即可：

```text
帮我安装这个 skill 并配置好依赖：https://github.com/Invalid-Team/HyPaper
```
也可以手动安装：

1. 下载或克隆项目，在 Codex 中打开包含 `skills/` 和 `script/` 的项目目录。
2. 在对话里指定一个 `SKILL.md`，写清目标，并附上相关材料。比如选题笔记、已有论文、实验数据或待修改的稿件。
3. 保留 `skills/` 和 `script/` 的相对位置。文献检索、论文起草和概念绘图技能会从这里找到共用的 Gemini 脚本。

可以从下面三条请求开始。

```text
读取 skills/idea-evaluator/SKILL.md。根据我的选题笔记评估研究构想，找出最接近的已有工作，并提出一个最小验证实验。
```

```text
读取 skills/deep-research/SKILL.md。围绕我的研究问题检索代表性论文，核验主要来源，整理各论文的证据和局限。
```

```text
读取 skills/paper-writing-coach/SKILL.md。根据我的方法、实验结果和参考文献起草引言，标出仍缺证据的论断。
```

## 技能一览

| 技能 | 适用任务 |
| --- | --- |
| [`find-idea`](skills/find-idea/SKILL.md) | 探索研究方向，把宽泛的想法收窄成可验证的研究问题。 |
| [`idea-evaluator`](skills/idea-evaluator/SKILL.md) | 评估已有构想的新颖性和可行性，找出最能影响去留判断的证据。 |
| [`research-guide`](skills/research-guide/SKILL.md) | 制定研究计划、拆分里程碑，根据进展判断下一步。 |
| [`deep-research`](skills/deep-research/SKILL.md) | 检索、核验并综合学术文献，梳理共识、分歧与证据缺口。 |
| [`alignment-lab`](skills/alignment-lab/SKILL.md) | 设计和迭代语言模型行为与 AI 对齐实验，明确评测和对照。 |
| [`paper-writing-coach`](skills/paper-writing-coach/SKILL.md) | 根据研究材料搭提纲、起草章节或全文，并按现有证据修订。 |
| [`figure-designer`](skills/figure-designer/SKILL.md) | 根据真实数据绘制实验结果图，设计论文首图、方法图与实验流程图。 |
| [`paper-quality-review`](skills/paper-quality-review/SKILL.md) | 批判性阅读、投稿前自查，或根据审稿意见给修订事项排序。 |

## 可选接入 Gemini

安装 **Node.js 22 或更新版本**，并在运行 Codex 的环境中设置密钥。三个技能共用 [`script/gemini.mjs`](script/gemini.mjs)，脚本使用 Node.js 内置模块。

| 调用场景 | 子命令 | 用途 |
| --- | --- | --- |
| 文献检索 | `search` | 用 Gemini 的 Google Search grounding 发现来源，再核验并综合文献。 |
| 论文起草 | `chat` | 根据研究材料起草正文，也可用 `--session` 延续多轮改稿。 |
| 概念绘图 | `image` | 用 Nano Banana 生成或编辑概念草图。定量结果图基于实验数据绘制。 |

| 环境变量 | 用途 |
| --- | --- |
| `GEMINI_API_KEY` | 直连 Google Gemini API 时使用。 |
| `GEMINI_BASE_URL` | 使用中转站时设置为其基础地址，可含 `/v1` 或 `/v1beta`。 |
| `GEMINI_RELAY_API_KEY` | 中转站密钥。 |
| `GEMINI_RELAY_AUTH` | 中转站鉴权方式，默认 `x-goog-api-key`，也可设为 `bearer`。 |

中转站需支持 Gemini 原生 `generateContent`。文献检索还需要中转站透传 Google Search grounding 的来源数据。Gemini 不可用时，相关技能会使用当前模型和可用工具继续。

在项目根目录运行以下命令可以查看脚本用法。

```sh
node script/gemini.mjs --help
```

## 来源与致谢

[https://github.com/HKUSTDial/Supervisor-Skills](https://github.com/HKUSTDial/Supervisor-Skills)

