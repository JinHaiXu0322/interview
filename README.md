# AI 校招追问室 · 2026 实习与秋招面经

**[在线阅读与跨岗位搜索](https://jinhaixu0322.github.io/interview/)**　·　[下载五册离线版](https://jinhaixu0322.github.io/interview/five-books.zip)

五个岗位，3284 道面试题，来自 435 篇公开面经。162 张原理图关联 1281 道题，跨岗位共用的图只统计一次。

| 岗位手册 | 专题 | 题目 | 图解 | 直达 |
|---|---:|---:|---:|---|
| [大模型算法](https://jinhaixu0322.github.io/interview/llm.html) | 12 | 1052 | 70 | [公司面经](https://jinhaixu0322.github.io/interview/llm.html#sources) · [原理图解](https://jinhaixu0322.github.io/interview/llm.html#gallery) |
| [Agent 开发](https://jinhaixu0322.github.io/interview/agent.html) | 14 | 1705 | 53 | [公司面经](https://jinhaixu0322.github.io/interview/agent.html#sources) · [原理图解](https://jinhaixu0322.github.io/interview/agent.html#gallery) |
| [自动驾驶感知](https://jinhaixu0322.github.io/interview/driving.html) | 6 | 191 | 41 | [公司面经](https://jinhaixu0322.github.io/interview/driving.html#sources) · [原理图解](https://jinhaixu0322.github.io/interview/driving.html#gallery) |
| [具身感知](https://jinhaixu0322.github.io/interview/embodied.html) | 7 | 126 | 32 | [公司面经](https://jinhaixu0322.github.io/interview/embodied.html#sources) · [原理图解](https://jinhaixu0322.github.io/interview/embodied.html#gallery) |
| [VLA 算法](https://jinhaixu0322.github.io/interview/vla.html) | 8 | 210 | 44 | [公司面经](https://jinhaixu0322.github.io/interview/vla.html#sources) · [原理图解](https://jinhaixu0322.github.io/interview/vla.html#gallery) |

**[本轮精讲 106 题](https://jinhaixu0322.github.io/interview/?deep=1)**　·　[上轮修订 269 题](https://jinhaixu0322.github.io/interview/?corrected=1)　·　[早期精校 549 题](https://jinhaixu0322.github.io/interview/?revised=1)　·　[上批新增 264 题](https://jinhaixu0322.github.io/interview/?new=1)

本轮补充关键推导、判断依据和适用边界。可从[怎样选 LoRA 的秩和缩放](https://jinhaixu0322.github.io/interview/llm.html#JL25-Q04)、[线程被唤醒后为什么还得检查条件](https://jinhaixu0322.github.io/interview/agent.html#AL05-Q03)或[怎样验证 VLA 微调效果](https://jinhaixu0322.github.io/interview/vla.html#DV03-Q02)开始阅读。

修正了 [PPO 有效动作损失](https://jinhaixu0322.github.io/interview/llm.html#FL16-Q03)、[PPO 连续控制](https://jinhaixu0322.github.io/interview/driving.html#DB01-Q11)、[GRPO](https://jinhaixu0322.github.io/interview/llm.html#L12-Q06)、[KL 散度](https://jinhaixu0322.github.io/interview/llm.html#RX09-Q09) 和[滑动窗口均值](https://jinhaixu0322.github.io/interview/embodied.html#KR01-Q01)的数值边界问题。示例代码通过选定输入的测试，使用时还需核对数据精度、掩码与归约方式。

161 道题附有原理参阅链接，指向论文、技术规范或源码。面试问题的来源见题下的原帖。部分平台对访问有限制，不能保证所有链接始终可用。

## 阅读方式

点击岗位名即可在线阅读。进入手册后可按公司和面试记录展开答案，也可按专题、批次和题型筛选。点击公式可以放大，长公式可横向滚动。原理图可以放大或保存。

[查看交叉熵与 KL 散度的推导](https://jinhaixu0322.github.io/interview/llm.html#L19-Q01)　·　[查看 RRF 排名融合](https://jinhaixu0322.github.io/interview/agent.html#JZ03-Q05)

可按招聘批次、日期依据、月份、参考代码与图解组合筛选。[12 月面试](https://jinhaixu0322.github.io/interview/?month=12&time=interview)仅含有面试时间的记录。[按 12 月发帖时间收录](https://jinhaixu0322.github.io/interview/?month=12&time=post)的记录可能对应更早的面试。

离线版解压后，使用浏览器打开任意一本 HTML 文件即可。查看外部原帖需要联网。

## 来源说明

题目根据应聘者公开分享的面经转述，未经招聘方确认。每题保留原帖链接、公司与岗位信息。“发布”按发帖时间编目，“面试”按作者给出的面试时间编目。

五册按技术方向归类。部分相关岗位的面试也涉及这些考点，原岗位、批次依据和未披露的信息请看题下注释。

[查看来自小红书的 236 道题](https://jinhaixu0322.github.io/interview/?source=xhs)。原帖需要登录或无法直达时，可使用题下的“按标题查找”。部分笔记只显示月日，推定日期的依据见题下注释。部分校招批次由作者同期求职记录推定，已在原岗位后标注。

首页可按来源平台、是否仅看新增以及是否隐藏标有推定的记录筛选。原帖数按链接去重，同一篇中的多道题或多场面试只计一篇。

参考答案与图解由整理者制作，示意数据仅用于解释原理。如需纠错或反馈来源问题，请通过 [Issues](https://github.com/JinHaiXu0322/interview/issues) 提供岗位、题号或链接。请勿提交个人联系方式或未公开的面试材料。
