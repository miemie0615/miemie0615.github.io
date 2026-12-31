---
title: 捏捏实验室：一个解压玩具的 3D 小乐园
author: 一间工作室
pubDatetime: 2026-12-31T10:00:00+08:00
featured: true
draft: false
enableComment: true
category: 作品展示
tags:
  - 作品展示
  - Three.js
  - 减压玩具
  - 互动体验
description: 直接内嵌在博客里的 3D 捏捏乐，蜜桃团团、奶冻垂耳兔、焦糖布丁猫、橘子小啾与奶油小熊，五款造型任你揉捏。
timezone: "Asia/Shanghai"
---

> 2026 年 12 月 31 日。

忙碌了一年，最后一天给大家分享一个有趣的小项目 —— **捏捏实验室（Crunchy Squish Lab）**。

这是一个用 Three.js 做的 3D 捏捏乐网页应用，**直接嵌在这篇文章里**，打开就能玩，不用下载，不用注册。

---

## 🧸 直接开玩

用鼠标/手指按住捏，点击下面按钮进入游戏：

<a href="/squish-lab/index.html" target="_blank" style="display:inline-block;padding:12px 32px;background:var(--accent);color:#fff;border-radius:999px;text-decoration:none;font-weight:600;font-size:16px;">🎮 开始捏捏</a>

> 手机端建议横屏体验，底部面板切换款式。

---

## 🧸 五款捏捏任你选

| 款式 | 外壳与内芯 | 交互特点 |
|------|-----------|---------|
| 🍑 **蜜桃团团** | 粉白渐变薄壳、蜜桃粉凝胶与细小珠粒 | 碎片更密更薄，中慢回弹 |
| 🐰 **奶冻垂耳兔** | 奶白淡紫垂耳、紫色奶冻、珠粒与圆角奶冻块 | 轻柔短酥裂声，宽范围揉捏 |
| 🍮 **焦糖布丁猫** | 金黄主体、焦糖色顶壳、金黄奶馅 | 较厚大片，按压更深、回弹最慢 |
| 🍊 **橘子小啾** | 橘色圆壳、橙色果冻与大珠粒 | 较厚弧片，按压更浅、回弹最快 |
| 🧸 **奶油小熊** | 矮胖身体、小圆耳、奶油口鼻、树莓软心 | 中等按压与回弹 |

---

## ✨ 功能亮点

- **局部持续按压**：鼠标/手指按住不放，捏哪里变形哪里
- **拖动揉捏**：按住拖动，蜡壳会跟着变形
- **慢回弹**：松开手后，慢慢弹回原形
- **蜡壳破碎**：用力捏下去，外壳裂开、碎片飞散
- **声音开关**：怕吵可以关掉音效
- **移动端适配**：手机底部面板选款，触摸操作

---

## 🛠 技术栈

- **Three.js** — 3D 渲染
- **程序化建模** — 所有造型都是代码生成的 3D 模型，不是图片贴图
- **Material Deformation** — 局部形变与回弹物理模拟
- **Vite** — 本地开发

---

**项目来源**：[github.com/benjamindopowlowskif-beep/crunchy-squish-lab](https://github.com/benjamindopowlowskif-beep/crunchy-squish-lab)（MIT 协议）

最后，祝大家新年快乐 🎉
工作再忙，也别忘了给自己捏两下。
