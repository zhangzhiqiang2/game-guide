# 窃贼地精攻略站

## 基本信息

- **域名**：https://qieizeidijing.com
- **GitHub**：https://github.com/zhangzhiqiang2/game-guide
- **技术栈**：Next.js 16.2.6 + React 19 + TypeScript + Tailwind CSS v4
- **部署**：Vercel（项目名 game-guide）
- **状态**：已上线，10 篇攻略，游戏尚未发售

## 常用命令

- `npm run dev` — 启动开发服务器
- `npm run build` — 生产构建

## 设计规范（暗夜花园主题）

- 底色：#0f0d0a（深色森林绿黑）
- 高亮：#e8983e（琥珀色）
- 点缀：#c0392b（地精红）
- 字体：Lilita One（标题）+ Nunito（UI）+ Lora（正文）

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
  lib/guides.ts           — 10 篇攻略内容
  components/
    CategoryBadge.tsx     — 分类徽章
    FeedbackButton.tsx    — 右侧悬浮反馈按钮
```

## 待完成

- [ ] Google Search Console + 百度站长提交
- [ ] 游玩游戏后校对攻略准确性
- [ ] 替换反馈邮箱为真实邮箱

## 注意事项

- 该项目处于**维护模式**，只做小修小补，不进行大规模重构
- 攻略内容在 `app/lib/guides.ts`，修改时注意保持数据结构一致
