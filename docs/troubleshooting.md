# 🔍 Vercel 部署问题排查清单

## 问题：部署后显示 "加载失败，请稍后再试"

---

## ✅ 排查步骤

### 1. 检查浏览器控制台错误 ⭐ 最重要
**操作**：
1. 在部署的网站上，按 `F12` 打开开发者工具
2. 切换到 `Console` 标签
3. 刷新页面
4. 查看是否有红色错误信息

**常见错误**：
- ❌ `Failed to fetch` → 网络问题或 CORS 问题
- ❌ `Supabase not configured` → 环境变量未生效
- ❌ `401 Unauthorized` → Supabase Key 错误
- ❌ `Row Level Security policy violation` → RLS 策略问题

**请告诉我控制台显示的具体错误信息！**

---

### 2. 验证环境变量是否生效
**问题**：Vercel 环境变量配置后需要重新部署才能生效

**解决方案**：
1. 进入 Vercel 项目 Dashboard
2. 点击 `Deployments` 标签
3. 找到最新的部署
4. 点击右侧的 `...` → `Redeploy`
5. 勾选 `Use existing Build Cache` 取消勾选
6. 点击 `Redeploy`

---

### 3. 检查环境变量格式
**常见错误**：环境变量值包含多余的空格或引号

**正确格式**：
```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**错误格式**：
```
VITE_SUPABASE_URL="https://xxxxx.supabase.co"  ❌ 不要加引号
VITE_SUPABASE_URL= https://xxxxx.supabase.co   ❌ 不要有空格
```

**验证方法**：
1. 进入 Vercel → `Settings` → `Environment Variables`
2. 检查每个变量的值
3. 确保没有多余的空格、引号或换行符

---

### 4. 检查 Supabase RLS 策略
**问题**：Row Level Security 策略可能阻止了数据读取

**解决方案**：
1. 登录 [Supabase Dashboard](https://supabase.com/dashboard)
2. 选择你的项目
3. 进入 `Authentication` → `Policies`
4. 找到 `menu` 表
5. 确认有以下策略：
   - ✅ `Public dishes are viewable by everyone` (SELECT)
   - ✅ `Anyone can insert dishes` (INSERT)
   - ✅ `Anyone can update dishes` (UPDATE)
   - ✅ `Anyone can delete dishes` (DELETE)

**如果缺少 UPDATE 策略**：
在 SQL Editor 中运行：
```sql
create policy "Anyone can update dishes"
  on menu for update
  using ( true )
  with check ( true );
```

---

### 5. 检查 Supabase 项目状态
**问题**：Supabase 项目可能已暂停

**验证**：
1. 登录 Supabase Dashboard
2. 检查项目状态是否为 `Active`
3. 如果显示 `Paused`，点击 `Restore` 恢复

---

### 6. 测试 Supabase 连接
**使用浏览器直接测试**：

打开浏览器控制台（F12），粘贴以下代码（替换你的 URL 和 Key）：

```javascript
fetch('https://YOUR_PROJECT.supabase.co/rest/v1/menu?select=*', {
  headers: {
    'apikey': 'YOUR_ANON_KEY',
    'Authorization': 'Bearer YOUR_ANON_KEY'
  }
})
.then(r => r.json())
.then(data => console.log('Success:', data))
.catch(err => console.error('Error:', err));
```

**预期结果**：
- ✅ 成功：返回菜品数据数组（可能为空 `[]`）
- ❌ 失败：返回错误信息

---

### 7. 检查 CORS 配置（不太可能）
**问题**：Supabase 默认允许所有域名，但可以检查

**验证**：
1. Supabase Dashboard → `Settings` → `API`
2. 向下滚动到 `CORS`
3. 确认没有限制特定域名

---

### 8. 检查构建日志
**问题**：构建过程中可能有警告或错误

**操作**：
1. Vercel Dashboard → `Deployments`
2. 点击最新的部署
3. 查看 `Build Logs`
4. 查找是否有 `ERROR` 或 `WARNING`

---

## 🎯 快速诊断命令

**在 Vercel 部署的网站上，打开浏览器控制台运行**：

```javascript
// 检查环境变量是否加载
console.log('VITE_SUPABASE_URL:', import.meta.env.VITE_SUPABASE_URL);
console.log('VITE_SUPABASE_ANON_KEY:', import.meta.env.VITE_SUPABASE_ANON_KEY ? '已设置' : '未设置');
```

**预期结果**：
- ✅ 应该显示你的 Supabase URL
- ✅ 应该显示 "已设置"

**如果显示 `undefined`**：
→ 环境变量未正确配置或未重新部署

---

## 📞 下一步

**请提供以下信息**：
1. 浏览器控制台的错误信息（截图或文字）
2. 上述快速诊断命令的输出结果
3. Vercel 构建日志中是否有错误

有了这些信息，我就能准确定位问题并提供解决方案！
