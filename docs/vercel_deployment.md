# 🚀 电子菜单部署指南 - Vercel

## 📋 部署前准备

✅ **已完成**：
- [x] Git 仓库已初始化
- [x] 代码已提交到本地仓库
- [x] `.gitignore` 已配置（`.env` 文件不会被上传）

⏳ **待完成**：
- [ ] 创建 GitHub 仓库
- [ ] 推送代码到 GitHub
- [ ] 在 Vercel 部署
- [ ] 配置环境变量

---

## 步骤 1: 创建 GitHub 仓库

### 1.1 登录 GitHub
访问 [github.com](https://github.com) 并登录你的账号。

### 1.2 创建新仓库
1. 点击右上角的 `+` → `New repository`
2. 填写仓库信息：
   - **Repository name**: `electronic-menu`（或你喜欢的名称）
   - **Description**: `电子点菜单 - 基于 React + Supabase 的菜谱管理应用`
   - **Visibility**: `Public`（公开）或 `Private`（私有，推荐）
   - ⚠️ **不要**勾选 "Initialize this repository with a README"
3. 点击 `Create repository`

### 1.3 推送代码到 GitHub
GitHub 会显示一个页面，找到 **"…or push an existing repository from the command line"** 部分。

在你的项目目录中运行以下命令（替换 `YOUR_USERNAME` 为你的 GitHub 用户名）：

```bash
git remote add origin https://github.com/YOUR_USERNAME/electronic-menu.git
git branch -M main
git push -u origin main
```

> 💡 **提示**：如果推送时要求输入密码，建议使用 GitHub Personal Access Token 而不是密码。

---

## 步骤 2: 部署到 Vercel

### 2.1 注册/登录 Vercel
1. 访问 [vercel.com](https://vercel.com)
2. 点击 `Sign Up` 或 `Log In`
3. **推荐**：使用 GitHub 账号登录（这样可以自动关联仓库）

### 2.2 导入项目
1. 登录后，点击 `Add New...` → `Project`
2. 选择 `Import Git Repository`
3. 找到你的 `electronic-menu` 仓库，点击 `Import`

### 2.3 配置项目
Vercel 会自动检测到这是一个 Vite 项目，默认配置通常是正确的：

- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

⚠️ **不要点击 Deploy！** 先配置环境变量。

### 2.4 配置环境变量 ⭐ 重要！
在部署之前，必须配置 Supabase 环境变量：

1. 在 Vercel 项目配置页面，找到 **Environment Variables** 部分
2. 添加以下两个环境变量：

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | 你的 Supabase 项目 URL |
| `VITE_SUPABASE_ANON_KEY` | 你的 Supabase Anon Key |

> 💡 **在哪里找到这些值？**
> - 登录 [Supabase Dashboard](https://supabase.com/dashboard)
> - 选择你的项目
> - 进入 `Settings` → `API`
> - 复制 `Project URL` 和 `anon public` key

3. 点击 `Add` 添加每个变量

### 2.5 开始部署
1. 确认环境变量已添加
2. 点击 `Deploy` 按钮
3. 等待 1-2 分钟，Vercel 会自动构建和部署

---

## 步骤 3: 验证部署

### 3.1 访问你的网站
部署成功后，Vercel 会显示：
- ✅ 部署状态：`Ready`
- 🌐 网站地址：`https://electronic-menu-xxx.vercel.app`

点击链接访问你的网站！

### 3.2 测试功能
1. **入场动画** - 应该正常显示
2. **菜单加载** - 检查是否从 Supabase 加载数据
3. **管理模式** - 输入密码 `8888` 进入管理界面
4. **添加菜品** - 测试图片上传和数据保存
5. **修改/删除** - 测试编辑和删除功能
6. **随机选菜** - 测试随机功能
7. **冰箱搜菜** - 测试搜索功能

---

## 🔧 常见问题

### Q1: 部署后显示 "加载失败"
**原因**：环境变量未正确配置

**解决方案**：
1. 进入 Vercel 项目 → `Settings` → `Environment Variables`
2. 检查 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY` 是否正确
3. 修改后，进入 `Deployments` → 点击最新部署 → `Redeploy`

### Q2: 图片上传失败
**原因**：Supabase Storage 未正确配置

**解决方案**：
1. 确认已在 Supabase 中运行 `supabase_storage.sql`
2. 检查 Storage 中的 `dish-images` bucket 是否存在
3. 检查 bucket 的 RLS 策略是否正确

### Q3: 修改菜品失败
**原因**：缺少 UPDATE 权限策略

**解决方案**：
1. 在 Supabase SQL Editor 中运行 `supabase_update_policy.sql`
2. 刷新应用重试

### Q4: 推送到 GitHub 时要求密码
**原因**：GitHub 不再支持密码认证

**解决方案**：
1. 创建 Personal Access Token：
   - GitHub → `Settings` → `Developer settings` → `Personal access tokens` → `Tokens (classic)`
   - 点击 `Generate new token (classic)`
   - 勾选 `repo` 权限
   - 生成并复制 token
2. 使用 token 作为密码

---

## 🎉 部署成功后

### 自动部署
以后每次你推送代码到 GitHub，Vercel 会自动重新部署：

```bash
git add .
git commit -m "Update: 添加新功能"
git push
```

### 自定义域名（可选）
1. 进入 Vercel 项目 → `Settings` → `Domains`
2. 添加你的自定义域名
3. 按照提示配置 DNS

### 监控和日志
- **访问统计**：Vercel Dashboard → `Analytics`
- **部署日志**：Vercel Dashboard → `Deployments` → 点击任意部署查看日志
- **实时日志**：Vercel Dashboard → `Logs`

---

## 📞 需要帮助？

如果遇到问题：
1. 检查 Vercel 部署日志
2. 检查浏览器控制台错误
3. 确认 Supabase 配置正确
4. 参考本指南的常见问题部分

祝部署顺利！🚀
