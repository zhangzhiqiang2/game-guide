# 窃贼地精攻略站

Burglin' Gnomes（窃贼地精）中文玩家专属攻略站。

🍄 **网址**：[qieizeidijing.com](https://qieizeidijing.com)

## 关于

窃贼地精攻略站是一个面向 Burglin' Gnomes 中文玩家的攻略站点。游戏尚未正式发售，目前已收录 10 篇攻略，涵盖新手入门、道具刷新、敌人图鉴、联机教程、进阶技巧等内容。

- **域名**：qieizeidijing.com
- **部署**：Vercel
- **状态**：已上线

## 技术栈

- [Next.js](https://nextjs.org) 16 + React 19
- TypeScript
- Tailwind CSS v4
- 字体：Lilita One（标题）+ Nunito（UI）+ Lora（正文）

## 本地开发

```bash
npm run dev    # 启动开发服务器
npm run build  # 生产构建
```

## 文件结构

```
app/
  layout.tsx              — 根布局（header/footer/fonts/FeedbackButton）
  page.tsx                — 首页（hero + 攻略卡片 + 分类筛选）
  globals.css             — Tailwind v4 @theme + 文章排版
  sitemap.ts              — 自动生成 sitemap
  robots.ts               — robots.txt
  not-found.tsx           — 自定义 404
  guide/[slug]/page.tsx   — 动态文章页（SSG）+ 面包屑
  lib/guides.ts           — 攻略内容
  components/
    CategoryBadge.tsx     — 分类徽章
    FeedbackButton.tsx    — 右侧悬浮反馈按钮
```

## 许可

Burglin' Gnomes &copy; Fobri。本站为非官方玩家社区。
