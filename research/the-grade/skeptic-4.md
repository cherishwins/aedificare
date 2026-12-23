# Skeptic, lane 4: claims 3, 4, 5, 6, 10, 20

Input: `lane-4.md`. Page text checked against `src/pages/the-grade.astro`:
- line 43, the ladder entry `['L3', 'Assistant', true]`
- line 150, claims 4, 5 and 6
- line 166, claim 10
- lines 67-68, 216 and 228, claim 20

Every source was reopened on 2026-12-23 (UTC), in the Chinese. The fetch tool caps verbatim quotes at about 125 characters. Every quote below is as the tool returned it from the page. Two outlets carrying one release count as one source.

No source in this lane characterises Anthropic.

## Findings across the lane

1. **The researcher said the formal issuer and the 30 April notice "could not be confirmed from a readable copy". The SAC listing page settles both; the PDF is not needed.** https://std.sacinfo.org.cn/gnoc/queryInfo?id=31934533D5445F5FCED1BF79F6AE776C gives:
   - title: "关于批准发布《人工智能终端智能化分级 第1部分：参考框架》等16项国家标准化指导性技术文件的公告"
   - number: "2026年第19号"
   - issuer: "国家市场监督管理总局（国家标准化管理委员会）"
   - date: "2026-04-30"
   This bears on claims 4 and 5.
2. **That notice lists seven documents of the series, and only five of them are product parts.**
   - The seven: 177.1 参考框架, 177.2 总体要求, 177.3 移动终端, 177.4 微型计算机, 177.7 汽车座舱, 177.8 音箱, 177.9 耳机.
   - There is no 177.5 or 177.6. The tool reports: "The page does not list any 177 parts numbered 177.5 or 177.6."
   - SESEC, the EU-funded standards liaison in China (https://sesec.eu/?p=7915, 10 June 2026), says the series has nine parts. It says SAC/TC28 manages them "except Parts 5 and 6", which fall under SAC/TC242 (audio-video multimedia).
   - Television and glasses parts are therefore missing from the 30 April notice. I found no number or date for them.
   - Bearing on claim 6: "seven" is the ministry's count of product categories ("首批标准包括7个品类"). It is not a count of product parts.
3. **The page's "Assistant" names a different rung in an earlier scheme.**
   - CAICT's own terminal lab, in English, 19 Oct 2024: the earlier industry grading (Telecommunication Terminal Industry Forum, L1-L5) is "intelligent response level, intelligent assistance level, intelligent assistant level, intelligent collaboration level, and autonomous intelligence level". https://gma.caict.ac.cn/en/plat/cttl-t/terminal-intelligence-grading-definitions-reach-industry-consensus-for-the-first-time-accelerating-the-transformation-of-terminal-intelligence
   - In CAICT's English, "assistance" and "assistant" are two different levels. That is a further reason "Assistant" is wrong for 辅助级 (see claim 3).
   - The Chinese version of that scheme was not read (item 4).
4. **Walls, recorded and not worked round.**
   - bbtnews.com.cn (Chinese report of the 2024 forum scheme) returned 403.
   - openstd was not tried; lane 1 records it as walled.
   - The Xinjiang PDF was not needed (item 1).
5. **A possible quote drift in the researcher's CGTN line.**
   - The researcher has "along with the State Administration for Market Regulation, the Ministry of Commerce, jointly released".
   - My fetch returned "along with the State Administration for Market Regulation and the Ministry of Commerce, jointly released".
   - The two fetches differ. Check by eye before printing either.

---

## 3. The four grades: L1 Response, L2 Tool, L3 Assistant, L4 Collaborative.
**Skeptic: upheld.** The researcher's verdict (Chinese names hold, "Assistant" is wrong) and the suggested gloss "Assistance" both stand. There is one added reason, and no official English was found.

Evidence:
- MIIT, 电子信息司, header "发布时间：2026-05-08 17:36 来源：电子信息司": "终端智能化的分级体系，从L1响应级、L2工具级、L3辅助级到L4协同级，智能化水平依次提高，终端更“聪明”。" https://www.miit.gov.cn/gyhxxhb/jgsj/dzxxsnew/bzgf/art/2026/art_d5c1209b889b45fa97d4562845b1e184.html . The page has no English grade names.
- The same four names appear in:
  - Xinhua via gov.cn, 2026-05-08 20:54 (https://www.gov.cn/lianbo/202605/content_7068156.htm)
  - People's Daily Overseas, 9 May (https://paper.people.com.cn/rmrbhwb/pc/content/202605/09/content_30155640.html)
  - 人民邮电报 via Xinhua, 2026-05-12 09:15:14 (https://www.news.cn/tech/20260512/1517350612df4612b741b5498554b62a/c.html)
  All three carry the one release.
- CGTN, 08 May 2026: "English names for grade levels L1-L4: None are given". https://news.cgtn.com/news/2026-05-08/China-unveils-new-national-standards-for-AI-terminal-grading-1MZ5v5f8BJS/index.html
- SESEC, 10 June 2026, gives no English grade names. https://sesec.eu/?p=7915
- AIbase, 2026-05-08 11:40:03, confirmed: "L1 Response Level, L2 Tool Level, L3 Assistance Level, and L4 Collaboration Level". It cites no source for these names. It also says the full text was not yet on the national standards platform. https://news.aibase.com/news/27776 . It is a news site, not an official rendering.
- CAICT, 2024 (Findings, item 3): "intelligent assistance level" and "intelligent assistant level" are separate rungs of the earlier forum scheme.

Scope:
- 辅助级 is a level of assistance, the device assisting the user. "Assistant" turns the level into a thing, and in CAICT's own English for the 2024 scheme "assistant level" is a different rung from "assistance level".
- "Assisted" is the other candidate. I advise against it:
  - It reads as the device being assisted.
  - In Chinese-English usage it is the word for 辅助驾驶 (assisted driving). The page itself says "This is not a driving level."
- No official English rendering of the four names was found:
  - MIIT, CGTN and SESEC give none.
  - The standard's English title is not settled either. CGTN has "Grading the Intelligence of AI Terminals". Digital Policy Alert has "Intelligence grading of artificial intelligence terminals" (https://digitalpolicyalert.org/change/19355-national-standard-on-general-requirements-for-ai-terminal-intelligence-classification-gbz-1772-2026). Neither is an official rendering.
- Response (响应), Tool (工具) and Collaborative (协同) are fair glosses.

The page should say:
- In the ladder (line 43): `['L3', 'Assistance', true]`.
- If the owner wants the Chinese shown, the figcaption can carry: "L1 Response (响应级), L2 Tool (工具级), L3 Assistance (辅助级), L4 Collaborative (协同级); English glosses are ours. [01]"
- Smallest change: "Assistant" becomes "Assistance".

---

## 4. GB/Z 177-2026 went live on 8 May.
**Skeptic: amended.** The researcher's "overstated" stands. Two things change: the note that the 30 April date "could not be checked" is withdrawn (Findings, item 1), and the True as should not call 8 May the public release.

Evidence:
- SAC listing, notice 2026年第19号, issued by "国家市场监督管理总局（国家标准化管理委员会）", dated "2026-04-30". The column headers are "序号 | 国家标准化指导性技术文件编号 | 国 家 标 准 化 指 导 性 技 术 文 件 名 称 | 代替文件号 | 发布日期". Rows: "8 | GB/Z 177.1-2026 | 人工智能终端智能化分级 第1部分：参考框架 | | 2026-04-30" through "14 | GB/Z 177.9-2026 | 人工智能终端智能化分级 第9部分：耳机 | | 2026-04-30". There is no 实施日期 column. https://std.sacinfo.org.cn/gnoc/queryInfo?id=31934533D5445F5FCED1BF79F6AE776C
- MIIT, 2026-05-08 17:36: "工业和信息化部、商务部、市场监管总局等部门近日联合启动实施《人工智能终端智能化分级》（GB/Z 177—2026）系列国家标准。" The launch is "近日" (recently); no day is given.
- 人民邮电报 via Xinhua, 2026-05-12: "并于5月8日召开《人工智能终端智能化分级》系列国家标准发布宣贯会。" https://www.news.cn/tech/20260512/1517350612df4612b741b5498554b62a/c.html (this is row [04]).
- Xinhua via gov.cn, 8 May: "工业和信息化部等部门日前联合启动实施人工智能终端智能化分级系列国家标准" and "……在8日举行的标准发布宣贯会上说".
- People's Daily Overseas, dateline "本报北京5月8日电": "日前联合启动实施". No implementation date is given.
- AIbase carried the grade names at 11:40 on 8 May, before MIIT's 17:36 post (claim 3). This fits a release on the day of the meeting.

Scope:
- 30 April is the publication date (发布日期) of seven of the nine parts, in a notice from SAMR acting as SAC.
- 8 May is the day of the 发布宣贯会, the release-and-briefing meeting.
- The "launch" (启动实施) is dated only "近日/日前", in releases of 8 May.
- No implementation or effective date was found:
  - the SAC table has no column for one;
  - MIIT, Xinhua, People's Daily, 人民邮电报, CGTN and SESEC give none;
  - a targeted search for 实施日期 with 177.1, 177.2 and 177.3 returned nothing.
  This rests on absence. The standard's own cover page, which would print it, sits behind the openstd wall.
- "Went live" has no source.
- Parts 5 and 6 (television and glasses, by SESEC's committee note) are not in the 30 April notice. Their date is unknown.

The page should say: "GB/Z 177-2026 was published on 30 April and presented at a ministry launch meeting on 8 May. [01] [04]"

For the owner, outside this claim: line 245 says "On 8 May, the day the standard launched". It should read "On 8 May, at the launch meeting".

---

## 5. Three ministries signed it: industry, commerce, market regulation.
**Skeptic: amended.** The researcher's "overstated" stands. Their negative ("who issued the standard formally ... could not be confirmed") is overturned: the formal issuer is named.

Evidence:
- SAC listing: the notice approving the series is issued by "国家市场监督管理总局（国家标准化管理委员会）", 2026年第19号, 2026-04-30 (Findings, item 1).
- MIIT, 2026-05-08: "工业和信息化部、商务部、市场监管总局等部门近日联合启动实施《人工智能终端智能化分级》（GB/Z 177—2026）系列国家标准。"
- 人民邮电报 via Xinhua, 2026-05-12, the same release: "工业和信息化部、商务部、国家市场监管总局等部门近日联合启动实施……". On who attended the meeting: "工业和信息化部副部长熊继军出席会议并讲话。" and "商务部、国家市场监管总局有关司局负责同志……参加会议。"
- People's Daily Overseas, 9 May, the page's cite [02]: "工业和信息化部等部门日前联合启动实施人工智能终端智能化分级系列国家标准". It does not name MOFCOM or SAMR.
- Xinhua via gov.cn: "工业和信息化部等部门". The same.
- CGTN, 8 May: "jointly released". This is the same release in English; see Findings, item 5, on the exact wording.

Scope:
- "Signed" cannot stand:
  - The standard was approved and published by one body, SAMR acting as SAC.
  - The three ministries "and other departments" (等部门) jointly launched its implementation (联合启动实施). No source says any of them signed anything.
- "Three" is the number named, not the full list.
- The page cites [02], which names only MIIT. The three are named in MIIT's own release and in [04] (人民邮电报 via Xinhua), which carry one text.
- Row 02's note "Series launched 8 May by MIIT, MOFCOM, SAMR" misattributes on two counts:
  - the date: People's Daily says 日前;
  - the ministries: it names only MIIT.

The page should say: "The market regulator, as the Standardization Administration, issued it. Industry, commerce, market regulation and other departments launched it together. [01] [04]"
- Row 02's note: drop "by MIIT, MOFCOM, SAMR" and "8 May", and read "Series launched by MIIT and other departments".
- Row 04's note: add "MIIT, MOFCOM, SAMR and other departments jointly launched implementation".

---

## 6. Seven product classes sat the first exam, from handsets to car cockpits to earbuds.
**Skeptic: amended.** The researcher's facts are right; the verdict's reasoning is not. The researcher wrote that "sat the first exam" is "contradicted by 中国电子报's '涵盖…6大终端品类'". It is not. That sentence counts the classes reaching L3, and earphones were tested. The page's sentence nearly stands. It needs "earphones" for "earbuds", the L2 detail, and a cite.

Evidence:
- CAICT's call for the first round of testing, via IT之家, 2026/5/15 16:22:49. Headline: "中国信通院启动人工智能终端智能化分级测试工作，涉及手机、电脑、眼镜、电视、汽车座舱等". Window: 2026年5月13日至6月30日. The seven forms eligible for testing:
  1. 移动终端（含移动通信终端和平板式计算机）
  2. 微型计算机
  3. 电视接收机
  4. 眼镜
  5. 汽车座舱
  6. 音箱
  7. 耳机
  The item repeats "首批标准包括 7 个品类". https://www.ithome.com/0/951/007.htm
- 中国电子报, 陈存, 2026-07-17 21:09, carried on Sohu by the paper's own account: "首批测试涵盖移动终端、微型计算机、电视、眼镜、汽车座舱、音箱6大终端品类，共有来自17家企业的66款产品达到L3级智能化水平。" and "此外，还有1款眼镜、3款耳机达到了L2级智能化水平。" https://m.sohu.com/a/1051636272_121134737
- MIIT, 8 May: "首批标准包括7个品类" and "《标准》涉及移动终端、微型计算机、电视接收机、眼镜、汽车座舱、音箱、耳机等多种智能终端产品。"
- CGTN, 8 May, in English: "The inaugural batch covers seven major terminal categories". It writes "wireless earbuds" in one sentence and "earphones" in its list.

Scope:
- Seven is the number of product classes in the first batch of standards, and the number open to the first round of tests. It is not the number of parts: the 30 April SAC notice lists seven documents, but two are framework parts and only five are product parts (Findings, item 2).
- In the results, six classes reached L3. Earphones reached L2 (three products), as did one pair of glasses.
- A product graded L2 was tested, so earphones did sit the first round. Read in context, 中国电子报's "6大终端品类" are the classes with L3 products. The sentence goes on "共有……66款产品达到L3".
- 耳机 is "earphones", which takes in headphones as well. "Earbuds" narrows it; only CGTN's English paraphrase says earbuds.
- "From handsets to car cockpits to earphones" is fair to both lists.
- The page cites nothing for this sentence.

The page should say: "Seven product classes were open to the first round of tests, from handsets to car cockpits to earphones. Six reached L3; the earphones reached L2." Cite CAICT's call (IT之家, 15 May 2026) and 中国电子报 (17 July 2026). Neither is yet a row in section 08; lane 2's skeptic also asks for 中国电子报 to be added.

---

## 10. "The model does not sit the exam. The phone does. Model, operating system, apps and permissions, marked as one candidate."
**Skeptic: amended.** On substance, both "holds" verdicts stand. The source does say the model does not sit the exam, and that model, system, apps and permission mechanisms sit it as one team. Three things need changing:
- "Candidate" and "marked" are the page's metaphor laid over the source's own exam metaphor.
- The sentence has no cite.
- What it reports is the Geek Park writer's reading, not the standard's text.

Evidence (Geek Park, 张勇毅, dated "2026/08/07" on geekpark.net; Huxiu and 36Kr carry the same article): http://www.geekpark.net/news/368561
- "此外你可能也注意到了：这套标准其实并不是针对模型能力的测试。它把终端能力拆成感知、认知、执行、记忆和学习五个维度，下面再分用户感知、任务规划、工具调用、长短期记忆和情境适应等 14 项能力。"
- "L3 测试评的是模型装进具体手机后，能否和系统、应用一起完成任务。" The tool reports that the surrounding paragraph contrasts this with the separate model filing list (备案) of 15 July. On the article's account, filing is the compliance baseline for generative AI services, and the L3 test measures the terminal.
- "真正参加考试的不是一个模型，而是模型、系统、应用和权限机制组成的整支队伍。"
- "但模型再强，如果只能困在聊天框里回答问题，依然不足以让整台手机成为 L3。"

Scope:
- Does the source say the model is not tested on its own? Yes, in the writer's words:
  - "真正参加考试的不是一个模型" (what actually sits the exam is not a model);
  - "并不是针对模型能力的测试" (the standard is not a test of model capability).
  This is Geek Park's reading. No ministry or testing-body text says it. MIIT's text frames the grade as a grade of terminals throughout, which is consistent with it but does not say it.
- Is "marked as one candidate" what the source says?
  - Not word for word. The source says "整支队伍" (the whole team) sits the exam, and the test "评" (assesses) whether the model, once in a specific phone, completes tasks together with the system and apps.
  - "Marked as one" is a fair reading of 评 applied to the team. "Candidate" is the page's word for a team.
  - 权限机制 is "permission mechanisms", not "permissions".
- The page dates row 07 2026.08.06 (Huxiu). Geek Park's own page reads 2026/08/07. The original is Geek Park.

The page should say: "Model, operating system, apps and permission controls sit it together, as one team. [07]" The beat line "The model does not sit the exam. The phone does." can stand as the author's Position. Add [07] to it as well, since it restates Geek Park's "真正参加考试的不是一个模型".

---

## 20. Speech accuracy and generation speed have numbers; emotion perception, health perception and complex reasoning do not, run as scenario tests a professional judges.
**Skeptic: amended.** The researcher's "overstated" and their True as stand. There is one more overstatement they did not flag: "do not [have numbers]". The explainer never says the soft metrics have no numbers. It says they rely "mainly", "for now", on scenario tests.

Evidence (Sohu, 2026-08-28 17:02, account 东南沿海消息通; byline 陈宁, 袁李璟一, 赵梓辰, 王瑛辉, three at 先进制造计量中心几何量所 and one at 战略科技部战略规划科): https://www.sohu.com/a/1068912371_121106994
- Lane 1's skeptic checked this text character by character, and my reopening agrees with it: "值得一提的是，标准在“硬指标”上给出了明确的量化门槛。比如汽车座舱L1级要求低噪环境语音识别准确率不小于90%，L2级提升至92%；移动终端L3级内容生成要求出词速度大于20字/秒。"
- "但对于“情绪感知”“健康感知”“复杂推理能力”等“软指标”，目前主要依赖场景化测试，由专业人员判断结果是否“合理”。"
- My fetch confirms these are the only numeric thresholds in the article: "准确率不小于90%", "92%" and "大于20字/秒". No clause number is given for any of them.
- A second source for the numbers was sought. A search for "20字/秒" and 出词速度 with the standard's name found nothing outside this explainer.

Scope:
- Which metrics have numbers, from which document:
  - speech recognition accuracy for car cockpits: at least 90 percent at L1, 92 percent at L2, in a low-noise environment;
  - content-generation speed for mobile terminals at L3: more than 20 characters a second.
- Both come from the explainer alone. It introduces them with "比如" (for example) and cites no clause. Neither is from the standard's text, which was not reached.
- Other numbers for the mobile L3 test exist in another document. Geek Park [07] gives "at least 3 typical scenarios", "不低于 80%" of tool-call tasks, 5 minutes and 3 tries a task. So "speech accuracy and generation speed" are examples, not the full list of measured metrics.
- "Do not [have numbers]" is absence turned into fact. "目前主要依赖" is "for now, mainly rely on".
- "A professional" should be "professionals" (专业人员).
- The "Measured / Judged" figure (lines 67-68, 228) has the same problem: "The hard column has thresholds" presents two examples as the whole set.

The page should say: "Some hard metrics have numbers: in a car cockpit, speech recognition at least 90 percent accurate at L1 and 92 at L2; on a phone at L3, generation faster than 20 characters a second. Emotion perception, health perception and complex reasoning, an August explainer says, rely for now mainly on scenario tests, with professionals judging whether the result is reasonable. [08]"
- Figure note (line 228): "Examples from one explainer: the hard column has stated thresholds; the soft column is judged by professionals in scenario tests."

---

## Counts
upheld: 1 (3)
overturned: 0
amended: 5 (4, 5, 6, 10, 20)

Two negatives in the researcher's file are overturned within amended claims:
- the formal issuer and 30 April notice, under 4 and 5;
- "sat the first exam is contradicted", under 6.
