# 🚀 Vercel 部署指南

## 方式一：通过 Vercel 网站（最简单）

### 步骤 1：推送到 GitHub

```bash
# 初始化 Git（如果还没有）
cd /Users/jianglitong/career-assessment-h5
git init
git add .
git commit -m "Initial commit: 职业测评 H5 页面"

# 创建 GitHub 仓库后，推送代码
git remote add origin https://github.com/你的用户名/career-assessment-h5.git
git branch -M main
git push -u origin main
```

### 步骤 2：在 Vercel 部署

1. 访问 [vercel.com](https://vercel.com)
2. 使用 GitHub 账号登录
3. 点击 "Add New Project"
4. 选择刚才的 GitHub 仓库
5. 点击 "Deploy"

**完成！** 您会得到一个永久链接：
```
https://career-assessment-h5.vercel.app
```

---

## 方式二：使用 Vercel CLI

### 步骤 1：安装 Vercel CLI

```bash
npm i -g vercel
```

### 步骤 2：登录并部署

```bash
# 进入项目目录
cd /Users/jianglitong/career-assessment-h5

# 登录 Vercel
vercel login

# 部署
vercel

# 按提示操作：
# - Set up and deploy? Y
# - Which scope? 选择你的账号
# - Link to existing project? N
# - Project name: career-assessment-h5
# - In which directory is your code located? .
# - Want to override settings? N
```

### 步骤 3：部署到生产环境

```bash
# 部署到生产环境（使用自定义域名）
vercel --prod
```

---

## 📋 构建文件位置

生产版本已构建在：
```
/Users/jianglitong/career-assessment-h5/dist/
```

包含以下文件：
- `index.html` - 入口 HTML
- `assets/index-*.css` - 样式文件
- `assets/index-*.js` - JavaScript 文件

---

## 🌐 部署后的操作

### 更新自定义域名（可选）

1. 在 Vercel 项目设置中
2. 点击 "Domains"
3. 添加自定义域名
4. 按提示配置 DNS

### 查看部署日志

- 访问 Vercel 控制台
- 选择项目
- 查看 "Deployments" 标签

### 环境变量（如需要）

在 Vercel 项目设置中添加：
- Settings → Environment Variables
- 添加键值对
- 重新部署

---

## 💡 快速测试本地构建

```bash
# 预览生产构建
npm run preview

# 访问 http://localhost:4173/
```

---

## 🎯 分享链接

部署成功后，您会得到类似这样的链接：
- `https://career-assessment-h5.vercel.app`
- 或：`https://career-assessment-h5-git-你的用户名.vercel.app`

**直接分享这个链接给任何人即可！** 🎉

---

## 🔄 更新部署

每次代码更改后：

```bash
# GitHub 方式
git add .
git commit -m "更新内容"
git push

# Vercel 会自动重新部署！

# 或使用 CLI
vercel --prod
```

---

**项目路径**：`/Users/jianglitong/career-assessment-h5`
**构建路径**：`/Users/jianglitong/career-assessment-h5/dist/`
