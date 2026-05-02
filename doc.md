创建一个音乐/音频主题的单页 Landing Page。

## 技术栈
- Astro 6（最新稳定版）+ React + TypeScript
- Tailwind CSS 4（通过 @tailwindcss/vite 插件，不用 @astrojs/tailwind）
- GSAP + ScrollTrigger（npm install gsap）
- Google Fonts: Syne（标题）+ IBM Plex Mono（正文）

## 项目初始化
```bash
bun create astro@latest music-landing -- --template minimal --install --add react --git
cd music-landing
bun install @tailwindcss/vite tailwindcss gsap
```

## astro.config.ts
```typescript
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
```

## src/styles/global.css
```css
@import "tailwindcss";

@theme {
  --color-bg-dark: #0d0d0d;
  --color-bg-card: rgba(255, 255, 255, 0.05);
  --color-pink-neon: #ff006e;
  --color-purple-neon: #8338ec;
  --color-blue-accent: #3a86ff;
  --font-heading: "Syne", sans-serif;
  --font-body: "IBM Plex Mono", monospace;
}
```

## 架构规则
- 所有动画组件写成 React .tsx 文件，放在 src/components/
- 在 .astro 页面中用 client:load 或 client:visible 引入
- 排版全部用 Tailwind class
- 只有 Tailwind 无法实现的效果才用 pure CSS / inline style
- GSAP 用 useEffect + useRef + gsap.context()，cleanup 时 revert
- TypeScript 类型定义完整

## 页面结构
1. Hero Section — 音频波形动画背景
2. Features Section — 产品特性（假设是一个音乐 App）
3. Visualizer Section — 动态均衡器展示
4. Album Section — 专辑封面横向滚动
5. Testimonials Section — 用户评价
6. Footer — 底部信息

## 6 个 GSAP 动画

### 动画 1：音频波形 Hero 背景（WaveformBg.tsx）
- 用约 50 个 div 竖条排列成一排
- 每个竖条高度用 gsap.to() 做随机的上下循环动画（repeat: -1, yoyo: true）
- 每个竖条的 duration（0.3-0.8s）和 delay 都略有不同，形成自然波浪感
- 竖条颜色从中间到两边做渐变（中间亮粉，两边暗紫）
- 竖条容器用 Tailwind: className="flex items-end justify-center gap-[2px] h-48"
- 单个竖条: className="w-1 rounded-full"，高度和背景色用 inline style

### 动画 2：文字节拍弹跳（BounceTitle.tsx）
- 标题 "FEEL THE RHYTHM" 每个字母用 span 包裹
- 每个字母从上方落下并弹性回弹：gsap.from y: -100, ease: "bounce.out", stagger: 0.08
- 落地时每个字母底部有一个小的 scale 冲击波 div（scaleX: 0 → 1.5 → 0）
- 副标题做 typewriter 打字效果（逐字显现 + 闪烁光标 span）
- 字母排版用 Tailwind: className="text-7xl font-heading font-bold tracking-tight"

### 动画 3：3D 唱片旋转（VinylDisc.tsx）
- 纯 CSS 画 vinyl 唱片（同心圆 + 纹理 + 渐变 overlay 做反光）
- 唱片持续 rotateZ 旋转：gsap.to rotation: 360, repeat: -1, ease: "none", duration: 4
- 滚动到该区域时唱片从远处（scale: 0.3, opacity: 0）飞入 + 开始旋转
- 用 ScrollTrigger 触发入场动画
- 唱片尺寸和定位用 Tailwind: className="w-64 h-64 md:w-80 md:h-80 rounded-full mx-auto"

### 动画 4：均衡器柱状跳动（Equalizer.tsx）
- 5 组均衡器（每组 5-7 个竖条），滚动到 Visualizer 区域时触发
- 竖条做高度随机跳动，颜色渐变（绿→黄→红 根据高度百分比）
- 每组 stagger 启动，形成波浪传播效果
- 用 gsap.timeline + repeat: -1 做持续跳动
- ScrollTrigger 的 onEnter/onLeave 控制 timeline 的 play/pause（离开视口暂停节省性能）
- 5 组均衡器布局用 Tailwind: className="flex justify-between gap-8"

### 动画 5：专辑封面无限横向滚动（AlbumCarousel.tsx）
- 一排专辑封面卡片（8-10 张，用渐变色块 + 文字模拟封面），做无限循环横向滚动
- 用 gsap.to() xPercent + repeat: -1 + modifiers 实现无缝循环
- hover 某张封面时整体滚动减速（gsap.to timeline.timeScale, 0.2）
- 被 hover 的封面 scale up（scale: 1.1）+ 其他封面 opacity 降低
- 封面有轻微的 rotateY(-5deg) 倾斜
- 每张封面用 Tailwind: className="w-48 h-48 rounded-xl flex-shrink-0 flex items-end p-4"

### 动画 6：音符漂浮粒子（FloatingNotes.tsx）
- 页面滚动时从底部浮出音符符号（♪ ♫ ♬）
- 每个音符有随机的 x 偏移、rotation、大小和 opacity
- 用 ScrollTrigger scrub 让音符跟随滚动位置上升
- 音符颜色用主题强调色（pink-neon, purple-neon, blue-accent）
- 分布在页面两侧作为装饰
- 音符定位用 Tailwind: className="absolute text-2xl pointer-events-none"

## 视觉风格
- 深色基调：bg-dark 背景
- pink-neon 和 purple-neon 为主强调色
- 大量渐变：粉紫渐变用 Tailwind bg-gradient-to-r
- 卡片用毛玻璃：className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl"
- 模拟高端音乐 App 的现代暗色 UI