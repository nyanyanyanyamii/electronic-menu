# 🚀 电子点菜单 - 线上部署指南

本指南将帮助你将“电子点菜单”部署到互联网上，让任何人都可以通过链接访问。我们将使用 **Vercel** 进行托管（免费且速度快），并继续使用 **Supabase** 作为数据库。

---

## 第一步：准备 Supabase 数据库 (生产环境)

虽然我们在本地可能使用了 mock 数据或测试库，但在上线前，请确保你的 Supabase 项目已经准备好。

1.  **登录 Supabase**: 访问 [supabase.com](https://supabase.com/) 并登录。
2.  **创建项目**: 如果还没有，创建一个新项目（例如 `electronic-menu-prod`）。
3.  **获取 API 密钥**:
    *   进入 `Project Settings` -> `API`。
    *   复制 `Project URL`。
    *   复制 `anon` / `public` Key。
    *   **注意**: 稍后在 Vercel 部署时会用到这两个值。
4.  **创建数据表**:
    *   进入 `SQL Editor`。
    *   点击 `New Query`。
    *   复制并运行项目中的 `supabase_setup.sql` 内容（或使用下方的简化版）：

```sql
-- 创建菜单表
create table if not exists menu (
  id bigint primary key generated always as identity,
  name text not null,
  image text,
  category text,
  ingredients text[],
  taste text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 开启行级安全 (RLS)
alter table menu enable row level security;

-- 允许所有人查看菜单 (读取权限)
create policy "Public dishes are viewable by everyone"
  on menu for select
  using ( true );

-- 允许所有人添加/删除菜品 (为了演示方便，实际生产建议限制)
-- 注意：我们的应用前端有简单的密码保护，所以这里开启写权限是可行的
create policy "Enable insert for everyone"
  on menu for insert
  with check ( true );

create policy "Enable delete for everyone"
  on menu for delete
  using ( true );
```

---

## 第二步：将代码上传到 GitHub

Vercel 需要从 GitHub 拉取代码进行部署。

1.  **登录 GitHub**: 访问 [github.com](https://github.com/)。
2.  **创建新仓库**: 点击右上角 `+` -> `New repository`。
    *   Repository name: `electronic-menu` (或你喜欢的名字)。
    *   Visibility: `Public` 或 `Private` 均可。
    *   点击 `Create repository`.
3.  **上传代码**:
    *   在你的本地项目文件夹中打开终端。
    *   运行以下命令（假设你已经安装了 git）：
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/electronic-menu.git
    git push -u origin main
    ```
    *(将 `YOUR_USERNAME` 替换为你的 GitHub 用户名)*

---

## 第三步：使用 Vercel 部署

1.  **登录 Vercel**: 访问 [vercel.com](https://vercel.com/) 并使用 GitHub 账号登录。
2.  **导入项目**:
    *   点击 `Add New ...` -> `Project`。
    *   在 "Import Git Repository" 列表中找到刚才创建的 `electronic-menu`，点击 `Import`。
3.  **配置项目**:
    *   **Framework Preset**: Vercel 会自动识别为 `Vite`，无需修改。
    *   **Environment Variables (环境变量)**: 展开此选项，添加我们在第一步获取的 Supabase 密钥：
        *   Name: `VITE_SUPABASE_URL`, Value: `你的_Supabase_Project_URL`
        *   Name: `VITE_SUPABASE_ANON_KEY`, Value: `你的_Supabase_Anon_Key`
    *   点击 `Add` 保存每个变量。
4.  **点击 Deploy**:
    *   点击蓝色的 `Deploy` 按钮。
    *   等待约 1 分钟，Vercel 会自动构建并发布你的网站。

---

## 第四步：验证与分享

1.  **访问网站**: 部署完成后，Vercel 会给你一个域名（例如 `electronic-menu-tau.vercel.app`）。
2.  **测试功能**:
    *   打开链接，检查是否能看到菜单。
    *   尝试进入“管理模式”（密码 8888），添加一道新菜。
    *   刷新页面，确认新菜是否保留（这证明 Supabase 连接成功）。
3.  **分享**: 将链接发给你的家人朋友，他们就可以在手机上点菜了！

---

## 常见问题

*   **部署后显示空白？**
    *   检查 Vercel 控制台的 `Logs`，看是否有报错。
    *   确认环境变量 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY` 是否填写正确，且没有多余空格。
*   **无法添加菜品？**
    *   确认 Supabase 的 RLS 策略是否已执行（SQL 脚本中的 `create policy` 部分）。
    *   检查网络请求（F12 -> Network）是否有 401 或 500 错误。

祝你部署顺利！🎉
