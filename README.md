# 一间工作室 · 博客

基于 Astro + Tailwind CSS 的静态博客，部署在 GitHub Pages → `https://yihome.shop`。

---

## 📝 写文章

### 1. 新建文章文件

在 `src/content/posts/` 下新建一个 `.md` 文件，文件名就是文章的 **slug**（URL 路径）。

```
好例子：gujian-qitan-laser-badges.md
好例子：2026-12-bjd-autumn-collection.md
坏例子：我新建的娃衣.md    ← 含中文会导致 slug 乱码
坏例子：test.md           ← 太随意，日后排不清
```

### 2. Frontmatter 模板

每篇文章顶部必须有 YAML frontmatter，放在 `---` 之间：

```yaml
---
title: "文章标题（带引号，里面可以有中文标点）"
author: 一间工作室
pubDatetime: 2026-12-16T09:00:00+08:00
featured: true
draft: false
enableComment: true
category: 作品展示
heroImage: "https://你的封面图地址.png"
tags:
  - 作品展示
  - 娃衣设计
description: 一句话摘要，会出现在首页卡片和 SEO meta 里。建议 40~80 字。
timezone: "Asia/Shanghai"
---
```

### 3. 字段说明

| 字段 | 必填 | 说明 |
|---|---|---|
| `title` | ✅ | 文章标题，字符串 |
| `author` | ✅ | 作者名，固定填 `一间工作室` |
| `pubDatetime` | ✅ | 发布时间，ISO 8601 格式，固定 `+08:00` 北京时区 |
| `featured` | ❌ | `true` = 首页「精选」栏显示；不填默认 `false` |
| `draft` | ❌ | `true` = 本地 dev 可见、构建时隐藏；不填默认 `false` |
| `enableComment` | ❌ | 评论系统开关；不填默认 `false` |
| `category` | ❌ | **单个**主分类，字符串，用于 Works 汇总页聚合（见下文） |
| `heroImage` | ❌ | 封面图 URL（任意图片链接，支持 PNG/JPG/WebP/AVIF） |
| `tags` | ✅ | **数组**，一文章可以打多个标签，YAML list 格式 `- 标签名` |
| `description` | ✅ | 一句话摘要，用于 SEO og:description 和卡片简介 |
| `timezone` | ❌ | 固定填 `Asia/Shanghai` 就行 |

### 4. 关于 `tags` 的几点规矩

```yaml
tags:
  - 作品展示        # ← 可以用中文
  - BJD娃衣         # ← 中英文混排 OK
  - 设计效果图
  - 古剑奇谭        # ← 作品联名 / IP 名也可以当标签
```

**✅ 建议遵守**：

- **一篇 2~5 个标签**，太少没分类，太多太散
- 标签名**不要用空格**：用 `作品展示` 不用 `作品 展示`
- **同一篇的标签不要重复**，也不要和 `category` 完全一样（`category` 已经是主分类了，tags 用来补粒度）
- 大小写统一：写 `作品展示` 不写 `作品展示 WorksShow`
- 常用标签建议保持一致，方便 `tags/` 聚合页出内容：

| 标签 | 适合什么文章 |
|---|---|
| `作品展示` | 新作品发布，搭配 category |
| `工作室动态` | 公告、招募、阶段性总结 |
| `娃衣设计` | BJD 娃衣相关 |
| `国风周边` | 镭射吧唧、文创、二次元周边 |
| `设计效果图` | 平面/品牌视觉作品 |
| `特效影像` | 视频、剪辑、动态视觉 |
| `随笔` | 非作品类的碎碎念 |

### 5. 关于 `category`（Works 汇总页）

首页导航里有个「作品展示 → 娃衣 / 原创效果图」，它是**按文章的 `category` 字段聚合**的：

| 值 | 会出现在 Works 汇总 |
|---|---|
| `娃衣` | ✅ |
| `设计效果图` | ✅ |
| 其他值（如 `作品展示` / `工作室动态`） | ❌ 不出现在 Works 列表里，只出现在文章页 |

如果想让新作品进 Works 汇总，记得把 `category` 设成 `娃衣` 或 `设计效果图`（以后加新分类再改 astro-paper.config.ts）。

### 6. Markdown 正文

frontmatter 写完空一行，下面就是标准 Markdown：

```markdown
---
title: "例子"
# ...省略其他 frontmatter
---

正文从这里开始，空一行。

## 二级标题

**粗体**、*斜体*、[链接](https://example.com)、> 引用块、

![图片描述](图片URL)

### 三级标题

无序列表：

- 项目 A
- 项目 B
```

### 7. 放图片

正文里直接写 Markdown 图片语法：

```markdown
![这张图的 alt 描述](https://图片地址.png)
```

- 图片建议上传到 **七牛云 / imgremit / GitHub release** 等图床，拿到直链放进去
- alt 描述必写，屏幕阅读器和 SEO 都要
- 封面图用 `heroImage` 字段，不要在正文重复放第一张

---

## 🚀 写完之后

```bash
# 本地预览，4321 端口
pnpm dev

# 构建静态产物
pnpm build

# 推送代码，GitHub Pages 自动部署
git add .
git commit -m "post: 写了什么"
git push
```

提交到 `main` 分支后，`.github/workflows/deploy.yml` 会自动跑 build + pagefind，约 1~2 分钟后 `https://yihome.shop` 就会更新。

---

## 🗂️ 文件结构速查

```
astro-paper-main/
├── src/
│   ├── content/
│   │   ├── posts/          ← 博客文章都放这里（.md）
│   │   └── pages/          ← 独立页面（about 之类，.md）
│   ├── pages/               ← 路由文件（/about、/works、/tags 等）
│   ├── components/          ← UI 组件（Header、Card、Live2D 等）
│   ├── layouts/             ← 页面外壳 Layout
│   ├── i18n/                ← 中文文案（改这里改菜单文字）
│   └── styles/              ← 全局 CSS 主题变量
├── astro-paper.config.ts    ← 站点配置（站点标题、社交链接、analytics 等）
├── astro.config.ts          ← Astro 框架配置
└── .github/workflows/
    └── deploy.yml           ← Pages 自动部署
```
