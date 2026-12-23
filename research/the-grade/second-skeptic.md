# Second skeptic: The Grade, page as rewritten 23 Dec 2026

Read: /home/user/aedificare/src/pages/the-grade.astro (sections 00 to 08, rails, sources list) and the lede in src/lib/editions.mjs, against skeptic-1 to skeptic-7 and, where they did not settle the wording, the cited source reopened on 2026-12-23 (UTC). Source numbers resolved through src/lib/source-links.json, "the-grade". Quotes are as the fetch tool returned them from the page. No wall met on this pass; none worked round. No source read here characterises Anthropic.

Only failures are listed. Nine findings, all amended (none overturned outright). Sentences tested and found to hold are named once at the end, with no detail.

---

## 1. Section 04, Jiangsu [32]: the date makes the sentence mislead, and the category is misnamed

Printed: "Jiangsu opened a category for AI devices in April. What it checks is the barcode and the energy label. [32]"

Why it fails:
- [32] is the Jiangsu Department of Commerce's notice, as carried by Yangzi Evening News: title "关于实施江苏省2026年消费品以旧换新地方自主品类补贴政策的通告", "来源： 江苏省商务厅", posted "2026-04-18 07:13:00", signed "2026年4月17日". https://www.yzwb.net/news/tt/202604/t20260418_343362.html
- **17 April is thirteen days before the standard was published (30 April, [01]) and three weeks before the launch (8 May, [04]).** Set straight after the trade-in instruction, the sentence reads as Jiangsu choosing the barcode over a grade. No grade existed to check.
- None of the products in the category belongs to a class the first batch of standards covers: "“人工智能+”新一代智能终端：扫地机器人（含洗地机）、数码相机（含运动相机、无人机）、具身智能机器人（含人形机器人、机器狗、外骨骼助力机器人）". Robot vacuums are in the second batch, and its drafting began in July ([22]).
- "AI devices" stands in for the source's name, "'AI+' new-generation smart terminals". The list is robot vacuums, cameras, drones and robots. It has no phones or computers, which are national categories.
- On the condition: "新增商品须具有统一国标13位商品编码，其中有能效或水效标识的，须为中国能效或水效标识1级且已在能效或水效标识网备案。" So the code is required. The label is required only where the product carries one, and then it must be top grade, energy or water. The condition covers every new item, not only the AI+ category. Asked whether the text has 智能化分级, L3, GB/Z 177 or 等级认定, the tool's answer was no.
- **Better evidence exists, after the standard.** On 28 August Jiangsu's NDRC, finance and commerce departments revised the local list. It now includes "智能声控交互类的智能音箱、智能耳机、具身智能机器人". Speakers and earphones are classes with published parts of the standard (177.8, 177.9; [01]). The conditions are still "须具有统一国标13位商品编码" and, where labelled, "须为一级能效或水效产品". There is no grading term. https://www.jiangsu.gov.cn/art/2026/8/30/art_60096_11822471.html . Beijing is the same. On 23 July it added 智能耳机 (smart earphones) on these terms: "新增产品须具备智能功能，具有统一国标商品编码，其中有能效或水效标识的，须为1级能效或水效标准。" No grade. https://www.beijing.gov.cn/zhengce/zcjd/202607/t20260723_4780579.html

Replacement (smallest, keeps [32]):
"Jiangsu opened a category for 'AI+' devices on 17 April, before the standard was out. It asks for a product code and a top energy or water label. [32]"

Better (needs a new row 33 for the Jiangsu notice of 28 August, carried on jiangsu.gov.cn on 30 August):
"Jiangsu opened a category for 'AI+' devices on 17 April, before the standard was out. [32] In August it added smart speakers and earphones. It asks for a product code and a top energy label, not a grade. [33]"

---

## 2. Source row 32 describes a newspaper story; the document is a provincial notice

Printed: "Yangzi Evening News, 18 April 2026: Jiangsu's own subsidy categories for 2026 and what a product must carry to qualify."

Why it fails: the page is the notice itself, reprinted: "来源： 江苏省商务厅", signed "2026年4月17日" (URL above). The issuer and its date are missing from the description.

Replacement:
"Jiangsu Department of Commerce, notice of 17 April 2026, carried by Yangzi Evening News on 18 April: the province's own subsidy categories for 2026 and what a product must carry to qualify."

---

## 3. Section 02, Lenovo [19]: "led the part" is more than Lenovo claims

Printed: "By its own account it led the part on computers. [19]". Row 19: "its own account of drafting the series, in which it led the part on microcomputers."

Why it fails: Lenovo calls itself the lead company, working alongside three state institutes. It does not call itself the part's lead unit. Lenovo, "AI终端迎来“国标”！联想深度参编", 2026-05-08 18:00, https://mbrand.lenovo.com.cn/brand/ppn03755.html :
- "积极参与了七大部分的编制工作，并作为主导企业与中国软件评测中心（工业和信息化部软件与集成电路促进中心）、中国信息通信研究院、中国电子技术标准化研究院等单位协同完成《第4部分：微型计算机》的编制。"
- "联想成为“微型计算机”部分的主导编制企业。"
- The same page separates the standards' lead units from the companies drafting them: "参编单位参与了由各标准牵头单位组织开展的上百次线上线下研讨，由联想深度参编的第4部分微型计算机分级标准就有近30次。" For Part 4 it calls its own role 深度参编 (deep participation in drafting).

Replacement, section 02:
"By its own account it was the lead company on the part on computers, drafted with three state institutes. [19]"
Row 19:
"Lenovo, 8 May 2026: its own account of drafting the series, in which it calls itself the lead company on the part on microcomputers."

---

## 4. Section 06, the 133 million [25]: the market is left out

Printed: "Phones alone, by CAICT's count, were 133 million. [25]"

Why it fails: the count is phones shipped in China's domestic market. Wei Wei's figure says only "我国各类智能终端出货量" (skeptic-6), so "phones alone" is a part of a whole whose scope is unknown. Cailian Press via Eastmoney, 2026-07-29 13:57, headline "中国信通院：6月国内市场手机出货量1914.9万部 同比下降15.3%": "1-6月，国内市场手机出货量1.33亿部，同比下降5.5%，其中，5G手机1.23亿部". The figure is CAICT's ("中国信通院数据显示"), for January to June 2026, and covers all phones, not smartphones alone. https://finance.eastmoney.com/a/202607293825018542.html . The period and the counter are right. The market is missing.

Replacement:
"Phones alone, shipped in China's own market, were 133 million by CAICT's count. [25]"

---

## 5. Section 08, "Where it is wrong": the search is described as wider than it was, and the one unresolved rule goes unmentioned

Printed: "That no subsidy turns on a grade is a search, not a proof: the national notices, and every local rule that could be opened, read on 23 December 2026."

Why it fails:
- "Every local rule that could be opened" implies every rule that was tried and not walled. skeptic-3 records rules that were never tried: "I did not open Guangdong's provincial text of its own categories" and "I did not open a Zhejiang or Chongqing subsidy text". The local texts actually read were Jiangsu, Beijing, Hubei, Shanghai, the Shenzhen guide, and Shandong's 2027 plan.
- One local scheme stays open, and a reader is not told. Shandong pays makers per product, on a condition of certification that is not named. 21经济网, 2026-07-16, "山东省出台人工智能终端奖补政策": "入选名单的每个智能终端产品，最高获得100万元一次性资金奖补支持。" Products must meet "技术先进、产权明晰、通过认证、成功落地等要求". The certification is not named. https://m.21jingji.com/article/20260716/herald/c57b0058b9c33219926b664a84560d86.html . skeptic-3 recorded the official text (gxt.shandong.gov.cn) and a second copy as HTTP 503. This is an award to makers, not a consumer subsidy. Still, it is the one money rule found that asks for a certification, and the page's "no subsidy this edition could find" rests partly on not having read it.

Replacement:
"That no subsidy turns on a grade is a search, not a proof: the national notices, and the local rules read for Jiangsu, Beijing, Hubei, Shanghai and Shenzhen, on 23 December 2026. Shandong pays makers up to a million yuan a product that has passed a certification it does not name. Its text would not open."

---

## 6. Lede, editions.mjs: "laptops" narrows the class

Printed: "China wrote an IQ test for phones and laptops. It says the till comes next."

Why it fails: the class is 微型计算机 (microcomputers), and Xie Cun's word is 电脑, computers in general. In the first batch, 8 of Lenovo's 37 computers are desktops: "Of Lenovo's 37 computers, 29 are 便携式微型计算机 (portable) and 8 are 台式微型计算机 (desktop)" (skeptic-5, from https://www.ithome.com/0/978/276.htm). skeptic-6 made the same correction for section 00. The rest holds. "IQ" is the press's own metaphor: the 14 May headline carried by Xinhua is "AI终端'智商'标准落地" (skeptic-6). "It says the till comes next" rests on Xiong Jijun's third task [04] and Wei Wei's trade-in pledge [11].

Replacement:
"China wrote an IQ test for phones and computers. It says the till comes next."

---

## 7. Section 03: the cockpit threshold loses its condition

Printed: "In a car cockpit, speech recognition has to be at least 90 percent accurate at L1 and 92 at L2. [08]"

Why it fails: the explainer sets the threshold in a low-noise environment: "汽车座舱L1级要求低噪环境语音识别准确率不小于90%，L2级提升至92%" (skeptic-4, https://www.sohu.com/a/1068912371_121106994). Without the condition the bar reads as general accuracy.

Replacement:
"In a car cockpit, in low noise, speech recognition has to be at least 90 percent accurate at L1 and 92 at L2. [08]"

---

## 8. Section 06 beat: "every socket in the house" outruns the ten classes

Printed: "The ladder is being bolted to every socket in the house." (Not under a Position label, so it reads as fact.)

Why it fails: [22] gives ten named classes in drafting, not every device. The source says they reach school, home and factory: "新增腕式可穿戴设备、学习机、智能玩具、交互式电子白板、投影显示设备、工业控制计算机、照明系统、扫地机器人、智能门锁、翻译笔等10类产品，进一步覆盖教育、家居、工业等更为丰富的应用场景" (skeptic-3, https://news.qq.com/rain/a/20261019A0CJ9900). Industrial control computers and interactive whiteboards are not in the house. "Bolted" also says more than the source's 编制工作启动 (drafting started).

Replacement (fact, within the source):
"The ladder is spreading to the school, the home and the factory."
Or keep the line and set it under a Position label.

---

## 9. Source row 28: "wireless consumer devices" is wider than the FCC's scope

Printed: "Federal Communications Commission, public notice DA 26-1162, 27 October 2026: the U.S. Cyber Trust Mark, a voluntary cybersecurity label for wireless consumer devices."

Why it fails: the notice's scope is IoT products: "wireless consumer IoT products", and "the USCTM is a voluntary consumer program" (skeptic-7, https://docs.fcc.gov/public/attachments/DA-26-1162A1.txt). "Wireless consumer devices" would take in phones and laptops, the very products the edition is about. skeptic-7 could not confirm their exclusion. The same notice speaks of labelled products only in the future tense ("will bear the FCC IoT Label").

Replacement:
"Federal Communications Commission, public notice DA 26-1162, 27 October 2026: the U.S. Cyber Trust Mark, a voluntary cybersecurity label for wireless consumer IoT products, not yet on products."

---

## Checked, no finding

"The grade is meant as a door"; section 04 paragraphs 1 to 3; "None of it turns on an AI grade"; Huawei's first certificates [20] (IT之家: "获国标人工智能 L3 等级手机、电脑、电视首证", announced "昨日", i.e. 18 July); the closing Flash; "Three outlets count seventeen companies where the published table, by our count, names sixteen" (IT之家's table, column 委托单位, recounted: 16 distinct companies on the L3 rows, 18 when the L2 rows are included).

## Counts

upheld 0 · overturned 0 · amended 9 (the items tested and found to hold are listed above and not counted)
