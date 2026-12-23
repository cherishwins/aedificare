# Skeptic, lane 1 (the exam): claims 7, 8, 9, 19, 21

Input: `lane-1.md`. Edition text checked against `src/pages/the-grade.astro` (lines 85, 147, 151, 161, 208, 216, 217). All sources reopened 2026-12-23, in the Chinese.

## Findings across the lane

1. **The Huxiu lines the researcher quotes as the article are not the article.** "L4要求暂未确定" and "测试要求典型场景任务成功率不低于80%" come from a four-point summary at the top of the Huxiu page. No author is given for it. It is not in the Geek Park original (http://www.geekpark.net/news/368561, whose 摘要 reads only "一张证书，暂时还不会影响到你「换机」节奏。") and not in the 36Kr copy. The Huxiu body text matches 36Kr word for word, including "达到目标难度的工具调用任务比例不低于80%". So there are no "two versions" of the article. There is one article (Geek Park, carried by Huxiu, 36Kr, Sina, NetEase, ifeng, Pedaily, Baijing) plus an unsigned platform summary drawn from it.
2. **The article does name GB/Z 177.3-2026 and the mobile part.** The researcher's note on claim 7 ("never names GB/Z 177.3-2026 or the mobile part") is wrong. The article names it twice. See claim 7.
3. **GB/Z 177.3-2026 exists under that number, and it is the mobile part.** The SAC's listing of the 16 guidance documents approved together (https://std.sacinfo.org.cn/gnoc/queryInfo?id=31934533D5445F5FCED1BF79F6AE776C) reads: "GB/Z 177.3-2026 | 人工智能终端智能化分级 第3部分：移动终端 | 2026-04-30". The same list has 177.1, .2, .3, .4 (微型计算机), .7 (汽车座舱), .8 (音箱) and .9 (耳机).
4. **Walls, recorded and not worked round.**
   - openstd's 在线预览 for GB/Z 177.2-2026 (https://openstd.samr.gov.cn/bzgk/std/showGb?type=online&hcno=431583FF304763015BD90617D8A02C65) returns "当前浏览器暂不支持标准全文在线预览服务，请使用现代浏览器……重新打开当前页面", so there is no text. The user agent was not changed.
   - A Scribd upload titled "GBZ+177 2-2026" (https://www.scribd.com/document/1063997422/GBZ-177-2-2026) returns a "Client Challenge" page.
   - Zhihu (https://zhuanlan.zhihu.com/p/2086484957917091566) returns 403.
   - The Baidu Baike entry "人工智能终端智能化分级L3级认证" returns no body.
   - csres.com (GB/Z 177.4 entry) returns 503.
   - A search engine's summary attributes to "GB/Z 177.2—2026 第9.1条" two methods of deciding a grade: 符合性判定法, and 综合评分判定法 (a total score checked against grade thresholds). The only candidate it can have come from is the Scribd upload behind the challenge. **Unverified. Do not use.** It bears on claims 9 and 21, so the owner should know it is there.
5. **The researcher's note on claim 9 is wrong about "5 minutes per task, 3 attempts".** That is not an unverified AI summary of a standards index. It is in the Geek Park paragraph itself, on geekpark.net and 36Kr: "单项任务默认要在 5 分钟内完成，最多有 3 次机会".

---

## 7. L4 has a name, Collaborative. It has no test. The mobile standard marks its requirements TBD.
**Skeptic: overturned.** The researcher found "holds". It does not hold as worded, and the note the verdict rests on is false.

Evidence:
- Geek Park, 张勇毅. On geekpark.net the paragraph reads in full: "但其实这本身也是一个文字游戏：L3 的确是当前已经给出明确要求、可以进行测试的最高等级，但并非这套认证中的的最高等级：在标准细则中，L4 的名称是「协同级」，具体要求却直接标注为「待定」。面向手机和平板的 GB/Z 177.3—2026，目前也只规定了 L1、L2 和 L3 的测试方法。" http://www.geekpark.net/news/368561 ; same text at https://www.36kr.com/p/3927880410232960 and https://www.huxiu.com/article/4881201.html
- Same article: "整个系列采用「2+N」结构，前两部分给出参考框架和通用要求，再分别针对手机、电脑等终端制定测试方法；其中，移动终端对应的是 GB/Z 177.3—2026。"
- Same article: "这些问题没有稳定答案，L4 就很难拥有可重复的测试题。" The researcher wrote "难以拥有"; the text says "很难拥有".
- MIIT, 电子信息司, 2026-05-08 17:36: "终端智能化的分级体系，从L1响应级、L2工具级、L3辅助级到L4协同级" and "其中，L4协同级将根据产业发展水平，在后续修订中进一步明确和完善。" https://www.miit.gov.cn/gyhxxhb/jgsj/dzxxsnew/bzgf/art/2026/art_d5c1209b889b45fa97d4562845b1e184.html
- 赛迪研究院电子信息研究所 and 中国软件评测中心 (both MIIT bodies), 2026-05-26: "《标准》给出了L1～L3级的智能化关键能力……L4级及更高等级的划分将在后续修订中予以明确和完善。" https://www.163.com/dy/article/KTRJLVDV05348OX3.html

Scope:
- 待定 is said of L4's specific requirements as a whole ("具体要求却直接标注为「待定」"), not of particular requirements.
- The article places it "在标准细则中" (in the standard's detailed rules) and does not say which part.
- What it says of the mobile part, GB/Z 177.3-2026, is a different sentence: that part sets test methods for L1, L2 and L3 only. The Huxiu image caption "工信部对于适用于移动终端的L3要求介绍｜图片来源：工信部官网" suggests the writer was looking at mobile material. But the text does not tie 待定 to 177.3.
- The page joins the two sentences. So does its source list at line 85 ("GB/Z 177.3-2026 marks L4 TBD").
- The ministry never uses 待定. It says L4 will be defined in later revisions.
- "No test" holds for the mobile part, on Geek Park's reading. It also fits the ministry and CCID line that the standard gives key capabilities for L1 to L3 only.

The page should say: "L4 has a name, Collaborative. It has no test. The mobile standard, GB/Z 177.3-2026, sets test methods for L1 to L3 only, and the standard's detailed rules mark L4's requirements TBD. [07]"
Source list, line 85: change "GB/Z 177.3-2026 marks L4 TBD" to "GB/Z 177.3-2026 tests L1 to L3 only; L4 requirements TBD".

Correct in the researcher's notes:
- Strike "The article … never names GB/Z 177.3-2026 or the mobile part" and the sentence about the search-engine summary.
- "L4要求暂未确定" is the Huxiu page summary, not the article.

---

## 8. L3 means the phone asks a follow-up when the brief is thin, splits the task, calls the right apps, and remembers you between tasks.
**Skeptic: amended.** "Apps" is wrong, as the researcher found. "The right" is supported, contrary to the researcher. The source behind 8 has a better primary.

Evidence:
- Geek Park, verbatim on geekpark.net, 36Kr and Huxiu: "而手机厂商普遍提及的 L3，则是目前真正要达到的目标「辅助级」：手机要理解更完整的目标，信息不足时主动追问，把任务拆开，再根据情况选择和编排工具。它还要具备短期与长期记忆，让「不坐早班车」「酒店尽量靠近西湖」这类偏好在下一次任务中继续生效。" The researcher's 36Kr quotes check out character by character.
- Same article, Huxiu body: "L3级别的AI Agent的手机仍是一名助手：它能拆任务、调用工具、记住偏好". So the article does say "调用工具". It never says "调用应用".
- Beijing Daily, 2026-05-08 20:29, "记者从工信部获悉" (from the ministry). This is the better primary for the definition. General L3: "L3辅助级的终端则要求，能全面理解复杂意图，主动澄清模糊之处，自行将一个大任务拆解成小步骤，规划好流程，灵活调用各种工具去达成目标。" Phones and tablets: "手机和平板想达到L3级别，需要具备复杂意图理解与多模态融合感知，能够进行复杂的链式推理和任务规划，自动调动多步工具，还要能跨设备协同、迁移内容，并通过长期记忆和情境适应学习。" https://news.bjd.com.cn/2026/05/08/11733267.shtml

Scope:
- Both the ministry's line and Geek Park say tools, not apps.
- "根据情况选择" (chosen to fit the situation) carries "the right". The researcher called "right" an editorial addition; that is too strict.
- "Remembers you between tasks" holds: preferences carry into the next task, and the ministry text speaks of 长期记忆.
- The researcher's third quote, "L3要求手机可主动追问、拆解编排任务、留存用户长期偏好…" (labelled 虎嗅), is the unsigned Huxiu page summary, not the article.

The page should say: "L3 means the phone asks a follow-up when the brief is thin, splits the task, picks and orders the right tools, and remembers you between tasks." Smallest change: "calls the right apps" becomes "picks and orders the right tools". Keep [07], or add the ministry text via Beijing Daily as a cite; the owner decides.

---

## 9. Pass mark: 80 percent success across typical scenarios.
**Skeptic: amended.** The researcher's verdict stands; the reasoning and the rewording do not.

Evidence:
- Geek Park, full paragraph, verbatim on geekpark.net and 36Kr: "移动终端的测试也比一张演示海报具体。终端需要在至少 3 个典型场景中接受测试，达到目标难度的工具调用任务比例不低于 80%。单项任务默认要在 5 分钟内完成，最多有 3 次机会；端侧能力在离线环境中测，端云协同能力则在联网环境中测。" The next paragraph opens "除此之外，L3 的长期记忆至少需要覆盖 3 类信息", which places the 80 percent at L3 for mobile. http://www.geekpark.net/news/368561
- Huxiu body, same sentence: "终端需要在至少3个典型场景中接受测试，达到目标难度的工具调用任务比例不低于80%。"
- Huxiu page summary, unsigned, not in the original: "测试要求典型场景任务成功率不低于80%".

Are there two readings in different documents? No. Only one document carries the 80 percent: the Geek Park article. The "成功率" wording is a platform précis of that same article, not a second source, and not by the author as far as the page shows.

I found no independent second source. Searched: "任务成功率" with L3 and 80%; "工具调用任务" with 80%; "177.3/177.4" with 3次 and 5分钟. These were checked and do not carry the 80 percent:
- MIIT's launch text
- Beijing Daily
- People's Daily via Fujian 工信厅
- the CCID and 中国软件评测中心 explainer
- PChome via Tencent (21 Jul)
- 智东西 via ifeng (24 Sep)
- 中华网 (15 Oct)
- the Sohu explainer
- IT之家 (15 May, 17 Jul)
- 数据合规e站通
- 自贡市人工智能协会

The standard text was not reached (see Findings, item 4).

**Two readings survive, both inside the one Chinese sentence.** "达到目标难度的工具调用任务比例不低于80%" can be read as:
- (a) at least 80 percent of tool-call tasks completed at the target difficulty. This is in effect a success rate, and the next sentence (five minutes, three tries per task) leans this way.
- (b) at least 80 percent of the tool-call tasks set must be at the target difficulty. This is a rule about how the test is built, not a pass mark.

The article does not settle it, and the standard was not reached.

The page's "success" picks reading (a) and borrows the Huxiu summary's word. "Across typical scenarios" misplaces the 80 percent: the source makes it a share of tool-call tasks, with the device tested in at least three typical scenarios.

The researcher's True as ("at least 80 percent of target-difficulty tool-call tasks") drops the verb. That hides the ambiguity rather than keeping it.

The page should say: "Pass mark, by one reading of the mobile part: at least three typical scenarios, with at least 80 percent of tool-call tasks at the target difficulty; five minutes and three tries a task. [07]" If the owner wants "success", it must be attributed as an interpretation, not the standard's word.

Correct in the researcher's notes:
- "The Huxiu version says 成功率" becomes: the Huxiu page summary says 成功率; the Huxiu body says 比例.
- Strike "An AI-summary … that gave '5 minutes per task, 3 attempts' was not used: it is unverified and not from the text". It is in the article.

---

## 19. Certificates attach to one model on one software build.
**Skeptic: upheld.** The researcher's "overstated" and their True as both stand. The negative search they left open has now been run.

Evidence:
- Geek Park, 张勇毅, in the body as point two: "第二，L3评的是一款具体终端及其软硬件版本，不是给整个品牌发段位。" (Huxiu) ; "L3 评的是一款具体终端及其软硬件版本，不是给整个品牌发段位" (geekpark.net). Who says it: the Geek Park writer. No testing body or ministry is cited for it.
- CAICT's call for the first round of testing, via IT之家, 2026-05-15: "本次测试时间为 2026 年 5 月 13 日-6 月 30 日" and the seven product forms. It says nothing about samples, versions, certificate scope or validity. https://www.ithome.com/0/951/007.htm
- First-batch list via IT之家, 2026-07-17. Columns are company, product type, "产品型号" and grade. Entries read "1 华为终端有限公司 数字移动电话机 HOP-AL00 L3" and "1 华为终端有限公司 便携式微型计算机 HUAWEI MateBook Pro L3". No software or OS version is given for any product. https://www.ithome.com/0/978/276.htm
- 中华网, 2026-10-15. Three machines are reported to have passed "搭载银河麒麟桌面操作系统". The OS is named next to the model, but no build is given. https://digi.china.com/articles/20261015/202610151965677.html

Scope:
- "软硬件版本" is hardware and software version, not "software build".
- The writer speaks of what L3 assesses (评), not of what a certificate is attached to.
- The published list attaches the grade to a model number only.
- No certification rules document was found, by the researcher or by me.

The page should say: "Grades are for one device and its hardware and software version, not the brand." Add cite [07] and attribute it to the Geek Park writer, since the page currently cites nothing for this sentence (line 208).

---

## 21. A standards explainer published in August says it plainly: a device can clear every hard metric, land flat on the soft ones, and still take the grade.
**Skeptic: amended.** The researcher's verdict and True as stand. Two of the researcher's notes do not, and the byline needs correcting.

Evidence. Sohu, 2026-08-28 17:02, posted by the account "东南沿海消息通", with no original source given. https://www.sohu.com/a/1068912371_121106994
- Byline as printed: "陈宁，先进制造计量中心几何量所 所长／副研究员"; "袁李璟一，战略科技部战略规划科 助理工程师"; "赵梓辰，先进制造计量中心几何量所 助理工程师"; "王瑛辉，先进制造计量中心几何量所 高级工程师".
- Preceding paragraph: "值得一提的是，标准在“硬指标”上给出了明确的量化门槛。比如汽车座舱L1级要求低噪环境语音识别准确率不小于90%，L2级提升至92%；移动终端L3级内容生成要求出词速度大于20字/秒。"
- The paragraph itself: "但对于“情绪感知”“健康感知”“复杂推理能力”等“软指标”，目前主要依赖场景化测试，由专业人员判断结果是否“合理”。这也意味着，一个产品在语音识别等“硬指标”上轻松达标，在“软指标”上表现平平，仍可能通过等级认定——这是标准未来需要持续完善的方向。" The researcher's three quotes check out character by character.
- The article cites no clause of the standard. It names GB/Z 177-2026 and Parts 1 and 2 only.

Scope:
- "Every hard metric" is stronger than "语音识别等“硬指标”" (hard metrics such as speech recognition).
- "Still take the grade" drops "可能" (may).
- "Says it plainly" misdescribes the passage. It is the authors' own inference ("这也意味着"), hedged, and framed as a gap to be fixed. It is not a statement of the standard's rule, and no clause is cited for it.
- "Published in August" is the Sohu posting date. No earlier original was found.
- Who wrote it: four people, three at "先进制造计量中心几何量所" and one at "战略科技部战略规划科". The page names no parent body. The researcher's "a national metrology centre" is not on the page; a search for the unit found nothing. Strike "national".
- The researcher's note (3), that it is "one of a list of consequences, not a headline", is not borne out: it is one sentence closing one paragraph. Strike it.
- Counterweight, low authority: an unsigned May blog explainer (自贡市人工智能协会, https://www.zigongaia.com/sys-nd/316.html) says "各维度指标需同时达到对应等级阈值方可判定", which would cut against the explainer. The unverified 177.2 §9.1 lead (Findings, item 4) points the other way for scored categories. Neither is fit to print.

The page should say: "A standards explainer posted in August draws the inference: a device can clear hard metrics such as speech recognition, land flat on the soft ones, and may still take the grade. [08]" Source list, line 86: "Standards explainer by four metrology researchers (Sohu, account 东南沿海消息通, 28 Aug)".

---

## Counts
upheld: 1 (19)
overturned: 1 (7)
amended: 3 (8, 9, 21)
