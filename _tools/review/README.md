# 期末复习（二上语数外）

线上：`/english-daily/review/xinyuan/`、`/english-daily/review/youran/`。

- 内容：`content_math.py`（苏教版，题目自编，带验算）、`content_yw.py`（统编版写字表、听写词语、多音字）、`content_en.py` + `en.json`（2A 闯关单）、`plan.py`（日程）。
- 改完运行 `python3 _tools/review/build.py`，会重写 `review/` 里的页面、样式和脚本（文件名带哈希）。`review/audio/` 是闯关单词句的录音，不要删。
- 需要 `pip install pypinyin`。读音特殊的词在 `content_yw.py` 的 `PY` 里手工写。
- 打印版：`python3 _tools/review/print.py 输出目录`，再用 Chrome 打印成 A4 PDF（需要 Noto Sans SC 字体）。
- 进度存在 `xinyuan/review_2a_v1`、`youran/review_2a_v1`，键名和 `plan.py` 里已过去日期的任务顺序不要改。
- `_tools/build.py` 不会动 `review/`。
