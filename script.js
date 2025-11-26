// 全局变量
let allPosts = [];
let filteredPosts = [];

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化主题
    initTheme();
    
    // 如果是首页，加载文章
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        loadPosts();
        initSearch();
    }
    
    // 初始化主题切换按钮
    initThemeToggle();
});

// 初始化主题
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.body.classList.add('dark-mode');
    }
}

// 初始化主题切换按钮
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

// 切换主题
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// 加载文章数据
async function loadPosts() {
    try {
        const response = await fetch('posts.json');
        allPosts = await response.json();
        filteredPosts = [...allPosts];
        
        // 渲染文章列表
        renderPosts(filteredPosts);
        
        // 渲染分类按钮
        renderCategories();
        
    } catch (error) {
        console.error('加载文章失败:', error);
        document.getElementById('posts-container').innerHTML = '<p class="loading">加载文章失败，请稍后重试</p>';
    }
}

// 渲染文章列表
function renderPosts(posts) {
    const container = document.getElementById('posts-container');
    
    if (posts.length === 0) {
        container.innerHTML = '<p class="loading">没有找到匹配的文章</p>';
        return;
    }
    
    const postsHTML = posts.map(post => `
        <article class="post-card">
            <div class="post-date">${post.date}</div>
            <a href="${post.file}" class="post-title">${post.title}</a>
            <div class="post-summary">${post.summary}</div>
            <div class="post-meta">
                <span class="post-category">${post.category}</span>
                <div class="post-tags">
                    ${post.tags.map(tag => `<span class="post-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </article>
    `).join('');
    
    container.innerHTML = `<div class="posts-grid">${postsHTML}</div>`;
}

// 渲染分类按钮
function renderCategories() {
    const categoriesContainer = document.getElementById('categories-container');
    if (!categoriesContainer) return;
    
    // 获取所有唯一分类
    const categories = [...new Set(allPosts.map(post => post.category))];
    categories.unshift('全部'); // 添加"全部"选项
    
    const categoriesHTML = categories.map(category => `
        <button class="category-btn ${category === '全部' ? 'active' : ''}" data-category="${category}">
            ${category}
        </button>
    `).join('');
    
    categoriesContainer.innerHTML = categoriesHTML;
    
    // 添加分类点击事件
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', handleCategoryClick);
    });
}

// 处理分类点击
function handleCategoryClick(e) {
    // 移除所有按钮的active类
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    
    // 添加当前按钮的active类
    e.target.classList.add('active');
    
    const category = e.target.dataset.category;
    
    // 筛选文章
    if (category === '全部') {
        filteredPosts = [...allPosts];
    } else {
        filteredPosts = allPosts.filter(post => post.category === category);
    }
    
    // 重新渲染文章列表
    renderPosts(filteredPosts);
}

// 初始化搜索功能
function initSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
}

// 处理搜索
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    if (!searchTerm) {
        // 如果搜索框为空，恢复当前分类筛选
        const activeCategory = document.querySelector('.category-btn.active').dataset.category;
        if (activeCategory === '全部') {
            filteredPosts = [...allPosts];
        } else {
            filteredPosts = allPosts.filter(post => post.category === activeCategory);
        }
    } else {
        // 搜索标题和摘要
        filteredPosts = allPosts.filter(post => 
            post.title.toLowerCase().includes(searchTerm) || 
            post.summary.toLowerCase().includes(searchTerm)
        );
    }
    
    // 重新渲染文章列表
    renderPosts(filteredPosts);
}

// 格式化日期
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// 添加新文章的函数（供后续扩展使用）
function addNewPost(postData) {
    allPosts.push(postData);
    // 可以在这里添加保存到localStorage或其他存储的逻辑
    renderPosts(allPosts);
    renderCategories();
}

// 获取URL参数
function getUrlParam(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// 平滑滚动到顶部
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 监听滚动事件，显示/隐藏回到顶部按钮
window.addEventListener('scroll', function() {
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    if (scrollToTopBtn) {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    }
});