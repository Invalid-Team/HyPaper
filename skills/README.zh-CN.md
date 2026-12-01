[English](README.md)

## 科研技能

| 技能 | 用途 |
| --- | --- |
| [find-idea](find-idea/SKILL.md) | 探索研究方向，提出候选选题，或把宽泛的想法收窄为具体问题。 |
| [idea-evaluator](idea-evaluator/SKILL.md) | 评估已有研究构想，判断是继续推进、补充证据，还是调整方向。 |
| [paper-writing-coach](paper-writing-coach/SKILL.md) | 根据研究材料搭建提纲、起草章节或全文，并依据证据修订稿件。起草正文时优先用 Gemini，缺少密钥或请求失败时由当前模型接着写。 |
| [paper-quality-review](paper-quality-review/SKILL.md) | 帮助批判性阅读论文、投稿前自查，以及根据审稿意见安排修订。 |
| [figure-designer](figure-designer/SKILL.md) | 绘制实验结果图、论文首图和方法示意图。概念草图优先用 Gemini，定量图根据实际数据生成。 |
| [research-guide](research-guide/SKILL.md) | 协助制定研究计划并推进研究。 |
| [alignment-lab](alignment-lab/SKILL.md) | 设计和迭代有关语言模型行为与 AI 对齐的实验。 |
| [deep-research](deep-research/SKILL.md) | 检索、核验并综合学术文献。配置密钥时优先用 Gemini Search，否则由当前模型使用可用的检索工具继续。 |

`deep-research`、`figure-designer` 和 `paper-writing-coach` 共用一个脚本，分别调用 `search`、`image` 和 `chat` 子命令。安装或移动这套技能时，请保留 `skills/` 和 `script/` 两个目录的相对位置。[查看 Gemini 脚本](../script/gemini.mjs)
