# 个人学术网站

中山大学海洋科学学院卢文芳副教授的个人学术主页。基于 React + TypeScript + Vite 构建的静态单页应用（SPA），内容以数据文件驱动，支持中英文切换，部署于 GitHub Pages。

## 总体结构

网站采用**数据驱动 + 页面组件**的分层架构：

```
浏览器
  └── index.html
        └── main.tsx 入口
              └── App.tsx（路由、主题、语言）
                    └── Layout（导航栏 + 页脚）
                          └── pages/*（各页面）
                                ├── 读取 src/data/* 静态数据
                                ├── 调用 publications.ts / news.ts 中的统计与聚合函数
                                └── 组合 components/* 展示模块
```

**核心设计要点：**

| 层次 | 职责 |
|------|------|
| `src/data/` | 唯一内容源：个人信息、论文、学生、项目、数据产品、动态 |
| `src/pages/` | 路由页面，负责布局与数据展示逻辑 |
| `src/components/` | 可复用 UI 模块（轮播、导航、页脚等） |
| `src/contexts/` | 全局状态（中英文切换） |
| `src/components/ui/theme-provider.tsx` | 明暗主题（按时段默认 + 手动切换） |
| `public/` | 静态资源，构建时原样复制到 `dist/` |

**路由：** 使用 `HashRouter`（URL 形如 `/#/publications`），配合 `vite.config.ts` 中 `base: './'`，适配 GitHub Pages 子路径部署。

**统计数字：** 首页论文数量由 `getFirstOrCorrespondingAuthorPublications()`、`getQ2AbovePublications()` 等函数从 `publications.ts` 动态计算；简介中 `{paperCount}`/`{q2Count}` 占位符由页面替换。

## 文件树

```
personal/
├── .github/workflows/deploy.yml
├── public/
│   ├── Wenfang-CV-2025.pdf
│   └── images/
├── src/
│   ├── main.tsx / App.tsx / index.css
│   ├── components/
│   │   ├── Layout.tsx / Navbar.tsx / Footer.tsx
│   │   ├── HeroCarousel.tsx / PublicationsCarousel.tsx / StudentsCarousel.tsx
│   │   └── ui/
│   ├── contexts/LanguageContext.tsx
│   ├── data/
│   │   ├── profile.ts          # 个人简介、荣誉、教育、教学、社交（唯一源）
│   │   ├── publications.ts     # 论文与统计
│   │   ├── students.ts         # 学生团队
│   │   ├── projects.ts         # 项目（含周期、相关论文 ID）
│   │   ├── dataProducts.ts     # 数据产品与专著
│   │   ├── news.ts             # 手动动态 + 论文媒体报道聚合
│   │   └── index.ts
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Publications.tsx / PublicationDetail.tsx
│   │   ├── Students.tsx / StudentDetail.tsx
│   │   ├── Teaching.tsx        # 教学课程
│   │   ├── News.tsx            # 动态聚合
│   │   ├── Projects.tsx / DataProducts.tsx / Contact.tsx
│   ├── hooks/ / lib/
├── index.html                  # SEO：description、OG、Person JSON-LD
├── vite.config.ts
└── README.md
```

## 页面与路由

顶部导航：**首页 · 研究成果 · 学生团队 · 新闻动态 · 科研项目**。联系方式不在顶栏，首页按钮、学生页和页脚仍可进入 `/#/contact`。教学 / 数据产品仍可通过首页快捷入口或直接 URL 访问。

| 路由 | 页面文件 | 说明 |
|------|----------|------|
| `/#/` | `Home.tsx` | 简介（读 profile）、教育/任职、统计、轮播、学生团队后活页风格最新动态（5 条，白底）、快捷入口 |
| `/#/publications` | `Publications.tsx` | 论文列表（中英） |
| `/#/publications/:id` | `PublicationDetail.tsx` | 详情；复制引用 / BibTeX |
| `/#/students` | `Students.tsx` | 学生团队 |
| `/#/students/:id` | `StudentDetail.tsx` | 学生详情 |
| `/#/teaching` | `Teaching.tsx` | 课程与教学荣誉（不在顶栏） |
| `/#/news` | `News.tsx` | 媒体报道与站内动态（顶栏） |
| `/#/projects` | `Projects.tsx` | 科研项目（周期 + 相关论文） |
| `/#/data-products` | `DataProducts.tsx` | 数据产品；`paperId` 站内链到论文（不在顶栏） |
| `/#/contact` | `Contact.tsx` | 联系方式与学术外链（含 Scholar、学院页；不在顶栏） |

## 数据文件说明

### `profile.ts`
姓名、单位、联系方式、社交（知乎 / ResearchGate / ORCID / Scholar / 学院页）、荣誉、`awards`（首页 3+2）、`education`、`roles`、`teaching`、`bio`/`bioEn`（含 `{paperCount}`/`{q2Count}`）。**首页与 Contact 均以此为唯一内容源。**

### `publications.ts`
论文结构化列表；详情页支持 DOI/PDF/数据/代码、亮点、图表、媒体报道；侧边栏可复制引用与 BibTeX。`status` 字段用于标注未正式出版状态（如 `in press`），列表、详情、首页轮播统一显示为「期刊名 (in press)」；`doi` 可缺省。`figures` 的 `image` 一律写相对路径（如 `images/xxx.png`），因站点部署在 GitHub Pages 子路径下，以 `/` 开头的绝对路径会 404。

### `news.ts` / `syncedNews.json`
- `manualNews`：手动动态
- `syncedNews.json`：学院官网 + 公众号检索结果（**全文**匹配「卢文芳」，不要求标题含名）
- `getAllNews()`：手动 → 同步结果 → 论文 `newsCoverage`，去重后**按时间从新到旧**；首页取前 5 条

更新同步数据：

```bash
npm run sync-news   # 写入 src/data/syncedNews.json，再提交即可上线
```

> 微信公众号无开放 API，脚本经搜狗检索（最多 3 页），解开跳转链为 `mp.weixin.qq.com`，并写入发布日期；可能触发验证码。学院官网 `/search/all?keys=` 更稳定。静态站无法在访客浏览器里实时爬公众号。
>
> 搜狗解出的签名链可能随时间失效。重要稿件的稳定短链请写入 `scripts/sync-news.mjs` 的 `SEED_NEWS`（与同标题自动结果去重，种子优先）。首页动态只展示按时间排序后的前 5 条。
>
> 2026-11-18 已种子化两条最新动态：[厦大物海系友返校报告](https://mp.weixin.qq.com/s/UdE7cuXNsmcYHuXzID23cg)（2026-11-06）、[17 家全重 AI 赋能海洋观探测倡议／代表工业产品适应性全重上台](https://mp.weixin.qq.com/s/sugqKIyqSBOnRv_8rRCsYw)（2026-11-18）。
>
> 2026-12-15 补种 [海科院新闻 | 我院获批国自然非集中申报重大重点等多个项目](https://mp.weixin.qq.com/s/e_jeKI-YMycLsLaNUFOf3Q)（2026-12-10，含卢文芳获批重大研究计划培育项目）。
>
> 2026-11-24 新增 [珠海市人工智能海洋学重点实验室获批](https://mp.weixin.qq.com/s/0Qk67UgwgrJs6ROsOPu2RA)（海洋知圈，2026-11-23，卢文芳任副主任）。海洋知圈海浪智能模式稿的搜狗签名链已换成短链 [H6et6892yKizVcq7bR-TRw](https://mp.weixin.qq.com/s/H6et6892yKizVcq7bR-TRw)（发布日由 2026-08-26 更正为 2026-08-23）。首页学生团队下方增加动态活页，整页跳转到 `/#/news`。
>
> 同日从动态中移除奖助金公示（article/10891）、大创培育名单（article/10543）、年会第四轮通知（article/10575）、观海临风签名链和 2024 年教职工生日会。青年编委指向 [OLAR 高质量发展](https://mp.weixin.qq.com/s/HYDal3DNTqrgERsFQE2bzw)，良师指向 [2025 年表彰仪式](https://mp.weixin.qq.com/s/IU0e7lYDrGlxrcVdy9SMDA)。「深蓝」拔尖班改为短链 [MWhhaC76-nMOPc42D_Qlpg](https://mp.weixin.qq.com/s/MWhhaC76-nMOPc42D_Qlpg)。
>
> 2026-11-24 逐条打开新闻外链：49 条里有 19 条打不开。其中 17 条是过期的搜狗签名链（打开为「参数错误」），另外 2 条论文报道返回 404（厦大重点实验室旧页、2018 年 EurekAlert）。短链和学院官网文章可以打开。
>
> 2026-12-05 的 NeuralSWM 六篇报道与 *Science Advances* 正式出版信息（DOI `10.1126/sciadv.aei3813`，卷 12 期 48）保留为当前内容。该条目里曾夹着 stash 冲突标记，导致 Pages 构建失败；标记已去掉，DOI 链接仍是 Science 官网。

### `students.ts` / `projects.ts` / `dataProducts.ts`
学生（含课题）、项目（`duration`、`relatedPublicationIds`）、数据产品（`paperId` 内链）与专著下载。最新主持项目含国家自然科学基金海岸带重大研究计划培育项目（2027–2029，粤港澳大湾区营养盐源汇复杂网络与临界动力）及面上项目（2027–2030，南海三维温盐流智能预报-重建中的物理约束与可解释性）。重点研发（海浪—风暴潮）关联 Liu-2024 / Yang-OE-2026 / Yang-SA-2026；广东省面上关联 He-OLAR-2026 与 Huang-GRL-2026。黄南翔为 2026 年入学硕士（原拟保送本科身份已改）。杨光宇、黄南翔、方希泓、孙浩宸的奖项含 MCC2026 海浪奖（全国三等奖）。

## 技术栈

- React 19 + TypeScript + Vite 7
- React Router DOM 7（HashRouter）
- Tailwind CSS 3 + shadcn/ui
- Embla Carousel / Lucide React
- ThemeProvider（时段默认明暗 + 手动切换）
- GitHub Actions → GitHub Pages

## 主题（夜间模式）

- 默认：本地时间 **19:00–06:59** 夜间，其余日间；`index.html` 内联脚本防闪烁
- 手动：导航栏月亮/太阳按钮；偏好键 `vite-ui-theme`

## 快速开始

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build
npm run preview
npm run lint
```

## 内容维护指南

### 添加论文
编辑 `src/data/publications.ts` 数组头部；学生一作填 `firstAuthorId`，并在 `students.ts` 对应学生的 `publications` 列表追加引用串。若有媒体报道，填 `newsCoverage`，会自动出现在动态页。

近期已录入：Yang et al. (2026) *Science Advances*（NeuralSWM，DOI `10.1126/sciadv.aei3813`，卷 12 期 48，绑 `yang-guangyu`；六篇公众号报道已种子化）；Huang et al. (2026) *Geophysical Research Letters*（黄南翔一作，通讯卢文芳*，绑 `huang-nanxiang`）；He et al. (2026) *Journal of Marine Systems*；Yang et al. (2026) *Ocean Engineering*（双通讯，分别绑 `he-jiangnan` / `yang-guangyu`；已补关键词、亮点、NWM 框架图与公众号/学院报道）。

### 更新简介 / 奖励 / 教学
只改 `src/data/profile.ts`（勿在 `Home.tsx` 再写一份 bio）。

### 添加站内动态
编辑 `src/data/news.ts` 的 `manualNews`。

### 更新学生 / 项目 / 数据产品
分别编辑对应 `src/data/*` 文件。数据产品填 `paperId` 即可站内跳转论文详情。

### 更新个人简历
PDF 放入 `public/Wenfang-CV-2025.pdf`；链接须用相对路径。

### Google Scholar
`profile.social.scholar` 指向个人 Citations 主页：`https://scholar.google.com/citations?user=5HyaDhsAAAAJ&hl=zh-CN`。

## 部署

推送 `main` 后，`.github/workflows/deploy.yml` 自动构建并发布到 GitHub Pages。

## 联系方式

- 邮箱：luwf6@sysu.edu.cn
- 地址：珠海市香洲区唐家湾中山大学珠海校区

## 许可证

本项目为个人学术主页，仅供学习和研究使用。
