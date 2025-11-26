# 我的个人博客

一个简单易用的静态个人博客，使用纯HTML、CSS和JavaScript开发，无需后端服务器。

## 功能特性

- ✅ 首页展示文章列表（标题、发布日期、摘要、分类/标签）
- ✅ 文章详情页展示完整内容
- ✅ 分类/标签系统，支持按分类筛选文章
- ✅ 响应式设计，适配手机、平板、电脑等设备
- ✅ 支持搜索文章标题和摘要
- ✅ 支持日间模式和夜间模式切换
- ✅ 简洁现代的设计风格

## 文件结构

```
├── index.html          # 首页
├── about.html          # 关于页
├── styles.css          # 样式文件
├── script.js           # JavaScript文件
├── posts.json          # 文章配置文件
├── posts/              # 文章目录
│   ├── post1.html      # 示例文章1
│   ├── post2.html      # 示例文章2
│   └── post3.html      # 示例文章3
└── images/             # 图片目录
```

## 部署指南

### 方法一：使用 GitHub Pages（推荐）

1. **注册 GitHub 账号**
   - 打开 https://github.com/，点击"Sign up"注册账号

2. **创建仓库**
   - 登录后，点击右上角的"+"号，选择"New repository"
   - 仓库名称填写：`你的用户名.github.io`（例如：`zhangsan.github.io`）
   - 选择"Public"，勾选"Add a README file"
   - 点击"Create repository"

3. **上传文件**
   - 进入仓库，点击"Add file" → "Upload files"
   - 选择博客的所有文件（index.html、about.html、styles.css、script.js、posts.json、posts目录、images目录）
   - 点击"Commit changes"

4. **访问博客**
   - 等待几分钟后，在浏览器中输入 `https://你的用户名.github.io` 即可访问

### 方法二：使用 Vercel

1. **注册 Vercel 账号**
   - 打开 https://vercel.com/，使用 GitHub 账号登录

2. **导入项目**
   - 点击"New Project"
   - 选择"Import Git Repository"
   - 连接 GitHub 仓库，选择你的博客仓库

3. **部署项目**
   - 点击"Deploy"
   - 部署完成后，Vercel 会生成一个域名，例如：`your-blog.vercel.app`

4. **访问博客**
   - 在浏览器中输入生成的域名即可访问

### 方法三：本地访问

1. **下载文件**
   - 将博客的所有文件下载到本地

2. **使用浏览器打开**
   - 找到 `index.html` 文件，双击即可在浏览器中打开
   - 注意：本地访问时，搜索功能可能无法正常工作（因为浏览器的安全限制）

## 如何添加新文章

1. **创建文章文件**
   - 在 `posts` 目录中创建一个新的 HTML 文件，例如：`post4.html`
   - 复制现有文章的内容，修改标题、日期、内容等信息

2. **更新配置文件**
   - 打开 `posts.json` 文件
   - 在数组中添加一个新的文章对象，包含以下字段：
     ```json
     {
       "id": "4",
       "title": "新文章标题",
       "date": "2024-01-18",
       "summary": "文章摘要",
       "category": "分类名称",
       "tags": ["标签1", "标签2"],
       "file": "posts/post4.html"
     }
     ```

3. **上传文件**
   - 将新创建的文章文件和更新后的 `posts.json` 文件上传到服务器

4. **刷新博客**
   - 打开博客首页，刷新页面即可看到新文章

## 如何修改博客样式

1. **修改主题颜色**
   - 打开 `styles.css` 文件
   - 找到 `:root` 选择器，修改 CSS 变量的值

2. **修改布局**
   - 调整 `styles.css` 中的布局相关代码
   - 例如：修改 `posts-grid` 的 `grid-template-columns` 属性可以调整文章卡片的列数

3. **修改字体**
   - 在 `styles.css` 中修改 `body` 选择器的 `font-family` 属性

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 技术栈

- HTML5
- CSS3（Grid、Flexbox、CSS Variables）
- JavaScript（ES6+）
- 纯静态网站，无需后端服务器

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎通过以下方式联系：

- Email: your-email@example.com
- GitHub: https://github.com/your-username

---

祝愉快使用！ 🎉