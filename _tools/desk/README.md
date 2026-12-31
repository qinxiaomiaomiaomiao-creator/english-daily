# 学习工作台（二上语数英）

线上：`/english-daily/desk/xinyuan/`、`/english-daily/desk/youran/`。

思路来自家长朋友的工作台（星图加四步微通关），按两个孩子的情况改过：只做二年级上册，不要自然拼读，不接 AI（仓库公开，密钥不能放在网页里）。

- 改完运行 `python3 _tools/desk/build.py`，会重写 `desk/`。数学出题器改完先跑 `node _tools/desk/test.js`，每个生成器验算 4000 遍。
- `gen_math.js` 数学出题；`points.js` 知识点和英语语法题；`content_cn.py` 老师默写单的词、古诗、名句、选字；`ju.py` 语境听写的句子；`app.js`、`app.css` 页面。
- 单元重点、多音字、英语单词和录音位置直接用 `_tools/review/data.json`，录音用 `review/audio/`，单词图用 `assets/w3d/`。
- `plan_pdf.py` 是期末复习 PDF 的日程，PDF 改日程时要一起改。考试日期 `EXAM`、听力营开始日期 `LB` 在 `app.js` 开头。
- 掌握规则：做完四步是“初步会了”，隔 1、3、7 天再做都对才是“真正掌握”。错题要隔天做对两次才清零，数学第二次会换数字。
- 考试前（1 月 15 日以前）只排 PDF 打勾和到期的题；1 月 17 日起每天每科一关，先快测再补；1 月 27 日起英语交给听力营。
- 心远每个数学小关多一道提优题；悠然先看图，提优题做完自选。
- 进度存在 `xinyuan/desk_2a_v1`、`youran/desk_2a_v1`，键名和小关的 id（如 `m2d`、`y3w0`）不要改，改了进度会丢。纸上错题的照片在 IndexedDB `desk`，不进备份码。
- 页面上只写“心远”“悠然”，不写全名。
