# 🍽️ 电子点菜单 (Electronic Menu)

一个基于 React + Supabase 的现代化菜谱管理应用，支持菜品管理、随机选菜、食材搜索等功能。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.x-61dafb.svg)
![Vite](https://img.shields.io/badge/Vite-5.x-646cff.svg)
![Supabase](https://img.shields.io/badge/Supabase-Latest-3ecf8e.svg)

---

## ✨ 功能特性

### 📋 核心功能
- **菜品展示** - 精美的卡片式菜单展示，支持分类筛选
- **随机选菜** - 老虎机式动画，解决"今天吃什么"的难题
- **食材搜索** - 根据现有食材智能匹配可做菜品
- **管理模式** - 完整的 CRUD 操作（增删改查）

### 🎨 界面特色
- **年轻活泼** - 采用鲜艳配色和动态动画
- **响应式设计** - 完美适配手机和电脑
- **入场动画** - 精心设计的欢迎动画
- **流畅交互** - 微动画提升用户体验

### 🔐 管理功能
- **密码保护** - 简单的客户端密码验证（默认：`8888`）
- **图片上传** - 直接上传图片到 Supabase Storage
- **实时同步** - 所有操作实时同步到数据库
- **表单验证** - 只需填写必要信息（菜名和分类）

---

## 🚀 快速开始

### 前置要求
- Node.js 16.x 或更高版本
- npm 或 yarn
- Supabase 账号

### 1. 克隆项目
```bash
git clone https://github.com/YOUR_USERNAME/electronic-menu.git
cd electronic-menu
```

### 2. 安装依赖
```bash
npm install
```

### 3. 配置环境变量
复制 `.env.example` 为 `.env` 并填入你的 Supabase 配置：

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 4. 配置 Supabase 数据库
在 Supabase SQL Editor 中依次运行：

1. **创建数据表**：
```bash
# 运行 supabase_setup.sql
```

2. **配置存储桶**：
```bash
# 运行 supabase_storage.sql
```

3. **添加更新权限**：
```bash
# 运行 supabase_update_policy.sql
```

### 5. 启动开发服务器
```bash
npm run dev
```

访问 `http://localhost:5173` 查看应用。

---

## 📦 项目结构

```
electronic-menu/
├── src/
│   ├── components/          # React 组件
│   │   ├── Admin/          # 管理相关组件
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── DishForm.jsx
│   │   ├── Entrance.jsx    # 入场动画
│   │   ├── Randomizer.jsx  # 随机选菜
│   │   └── IngredientMatcher.jsx  # 食材搜索
│   ├── services/           # API 服务
│   │   └── supabaseService.js
│   ├── constants/          # 常量配置
│   │   └── categories.js
│   ├── styles/             # 全局样式
│   │   └── main.css
│   ├── App.jsx             # 主应用组件
│   └── main.jsx            # 应用入口
├── docs/                   # 项目文档
│   ├── deployment_guide.md
│   ├── vercel_deployment.md
│   ├── code_review.md
│   └── troubleshooting.md
├── supabase_setup.sql      # 数据库初始化脚本
├── supabase_storage.sql    # 存储桶配置脚本
├── supabase_update_policy.sql  # 更新权限脚本
├── package.json
├── vite.config.js
└── README.md
```

---

## 🛠️ 技术栈

### 前端
- **React 18** - UI 框架
- **Vite 5** - 构建工具
- **Vanilla CSS** - 样式（年轻活泼风格）

### 后端
- **Supabase** - 数据库 + 存储 + 实时同步
  - PostgreSQL 数据库
  - Storage 图片存储
  - Row Level Security (RLS)

### 部署
- **Vercel** - 前端托管
- **GitHub** - 代码仓库

---

## 📖 使用指南

### 普通用户
1. **浏览菜单** - 首页展示所有菜品，可按分类筛选
2. **随机选菜** - 点击"今天吃什么"，让应用帮你决定
3. **食材搜索** - 点击"冰箱搜菜"，输入现有食材查找菜谱

### 管理员
1. **进入管理模式** - 点击右上角 ⚙️ 图标
2. **输入密码** - 默认密码：`8888`
3. **添加菜品** - 填写菜名、分类，可选上传图片
4. **修改菜品** - 点击菜品旁的"修改"按钮
5. **删除菜品** - 点击"删除"按钮并确认

---

## 🌐 部署指南

### 部署到 Vercel（推荐）
详细步骤请查看 [Vercel 部署指南](docs/vercel_deployment.md)

**快速步骤**：
1. 推送代码到 GitHub
2. 在 Vercel 导入项目
3. 配置环境变量
4. 点击部署

### 其他平台
- **Netlify** - 类似 Vercel 的部署流程
- **Cloudflare Pages** - 性能优秀的选择
- **GitHub Pages** - 需要手动配置构建

---

## 📚 文档

- [部署指南](docs/deployment_guide.md) - Supabase + Vercel 完整部署流程
- [Vercel 部署](docs/vercel_deployment.md) - Vercel 专用部署教程
- [代码审查报告](docs/code_review.md) - 代码质量评估和改进建议
- [故障排查](docs/troubleshooting.md) - 常见问题解决方案

---

## 🔧 开发

### 可用脚本
```bash
npm run dev      # 启动开发服务器
npm run build    # 构建生产版本
npm run preview  # 预览生产构建
```

### 环境变量
| 变量名 | 说明 | 必需 |
|--------|------|------|
| `VITE_SUPABASE_URL` | Supabase 项目 URL | ✅ |
| `VITE_SUPABASE_ANON_KEY` | Supabase 匿名密钥 | ✅ |

---

## 🎨 设计理念

### 配色方案
- **主色调**：珊瑚红 `#FF6B6B` - 活力与食欲
- **辅助色**：青绿色 `#4ECDC4` - 清新与现代
- **强调色**：明黄色 `#FFE66D` - 温暖与欢快
- **背景色**：米白色 `#FFF9F5` - 温馨与舒适

### UI 原则
1. **简洁直观** - 减少用户学习成本
2. **视觉愉悦** - 使用渐变、阴影和动画
3. **响应迅速** - 优化加载和交互性能
4. **移动优先** - 确保在小屏幕上的体验

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

### 贡献指南
1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

---

## 📝 待办事项

- [ ] 添加用户认证（Supabase Auth）
- [ ] 支持菜品评分和评论
- [ ] 添加购物清单功能
- [ ] 支持菜谱分享
- [ ] 添加营养成分显示
- [ ] 支持多语言（中英文）

---

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

---

## 👤 作者

**nyanyanyanyamii**
- Email: nyanyacatnya@126.com
- GitHub: [@nyanyanyanyamii](https://github.com/nyanyanyanyamii)

---

## 🙏 致谢

- [React](https://react.dev/) - UI 框架
- [Vite](https://vitejs.dev/) - 构建工具
- [Supabase](https://supabase.com/) - 后端服务
- [Vercel](https://vercel.com/) - 部署平台

---

## 📸 截图

> 💡 提示：在这里添加应用截图会让 README 更吸引人！

---

<div align="center">

**要么吃，要么被吃，不存在高下之分，吃是生者的特权！**

Made with ❤️ by nyanyanyanyamii

</div>
