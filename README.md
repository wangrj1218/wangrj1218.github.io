**https://wangrj1218.github.io/**
网页部署

# iPhone 页面静态复刻 · 完整版 README

> 单文件（`index.html`）纯 HTML + CSS 复刻 apple.com.cn/iphone 的静态页面。  
> 无 JavaScript、无后端、无构建工具，双击 `index.html` 即可在浏览器打开。

---

## 目录

1. 项目简介
2. 文件与运行方式
3. 页面板块总览
4. 各板块详细说明
5. 技术栈清单
6. 布局技术详解
   - 6.1 弹性布局 Flexbox
   - 6.2 网格布局 Grid
   - 6.3 定位布局 Position / Sticky
   - 6.4 盒模型与尺寸控制
   - 6.5 响应式设计
7. 视觉与排版
   - 7.1 CSS 变量与颜色体系
   - 7.2 字体与字号阶梯
   - 7.3 箭头图标
   - 7.4 按钮样式
   - 7.5 毛玻璃与过渡动画
8. 图片与响应式图片
9. 交互与无障碍
10. 未实现功能清单
11. 已知细节与可优化点
12. 版权声明

---

## 1. 项目简介

| 项目 | 说明 |
| --- | --- |
| 文件 | `index.html`、`README.md` |
| 技术 | 纯 HTML5 + CSS3 |
| 脚本 | 无 JavaScript |
| 框架 | 无 React / Vue / 构建工具 |
| 图片 | 全部引用 Apple 官方 CDN（`www.apple.com.cn`） |
| 字体 | 系统字体栈，不下载 webfont |
| 定位 | 桌面优先，通过 `max-width` 媒体查询适配平板与手机 |
| 兼容 | 现代浏览器；`backdrop-filter`、`aspect-ratio` 需较新版本 |
| 用途 | 静态设计复刻示例，仅用于学习与展示 |

**重要说明**：本页面是静态展示页，不包含登录注册、真实轮播、表单提交、购物车、详情路由、后端接口等功能。

---

## 2. 文件与运行方式

```text
项目根目录/
├── index.html      # 页面结构 + 内联 CSS
└── README.md       # 项目说明