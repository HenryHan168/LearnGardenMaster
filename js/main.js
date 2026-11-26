// 項目數據 - 可輕鬆添加新項目
const projects = [
    {
        id: 1,
        title: "LearnGarden 學習花園",
        description: "一個創新的學習管理平台，提供個人化的學習體驗和進度追蹤功能。採用現代化的網頁技術開發，具有直觀的用戶界面和響應式設計。",
        tags: ["HTML", "CSS", "JavaScript", "響應式設計", "用戶體驗"],
        icon: "fas fa-seedling",
        liveUrl: "https://henryhan168.github.io/learngarden/index.html",
        githubUrl: "#",
        featured: true,
        category: "教育平台"
    },
    {
        id: 2,
        title: "watchHR - 專業心率監測",
        description: "專為 Apple Watch 設計的專業級心率監測應用，提供實時心率追蹤、5個心率區間分析、三級警報系統和10種語言支援。採用 SwiftUI 和 HealthKit 開發，確保數據隱私和本地存儲。",
        tags: ["SwiftUI", "HealthKit", "Apple Watch", "iOS開發", "心率監測", "健康應用"],
        icon: "fas fa-heartbeat",
        liveUrl: "https://henryhan168.github.io/watchHRhtml/",
        githubUrl: "#",
        featured: true,
        category: "健康應用"
    },
    {
        id: 3,
        title: "LearnWord - 兒童英文學習",
        description: "專為 3-7 歲兒童設計的英文學習 App，包含 234 個精選單字、17 個學習類別和 30 個實用句型。提供 4 種測驗模式、發音驗證、每日打卡和錯題本功能，讓孩子在遊戲中快樂學習英文。",
        tags: ["SwiftUI", "iOS開發", "語音識別", "兒童教育", "英語學習", "遊戲化學習"],
        icon: "fas fa-book-reader",
        liveUrl: "https://henryhan168.github.io/learnword/",
        githubUrl: "#",
        featured: true,
        category: "教育應用"
    },
    {
        id: 4,
        title: "LearnNumber - 數字學習樂園",
        description: "專為兒童設計的數字筆順學習 App。用動畫示範 0 到 9 怎麼寫，孩子可以在螢幕上跟著練，也有認數字、點數量和小加法，把書寫基礎練穩。",
        tags: ["SwiftUI", "iOS開發", "兒童教育", "數字筆順", "遊戲化學習"],
        icon: "fas fa-calculator",
        liveUrl: "https://henryhan168.github.io/learnNumber-html/new_product_site/",
        githubUrl: "#",
        featured: false,
        category: "教育應用"
    },
    {
        id: 5,
        title: "EasyReader - 圖片閱讀",
        description: "給 iPad 用的漫畫與圖片閱讀器。直接選本機資料夾就能讀，不用轉檔、不用訂閱，還能裁掉多餘留白，閱讀進度會自動記住。",
        tags: ["iPad", "iOS開發", "漫畫", "圖片閱讀"],
        icon: "fas fa-book-open",
        liveUrl: "https://apps.apple.com/app/id6789815358",
        githubUrl: "#",
        featured: false,
        category: "閱讀應用"
    },
    {
        id: 6,
        title: "PicPdf2epub - 圖片轉電子書",
        description: "把相簿、掃描圖或 PDF 做成 EPUB 電子書，適合漫畫和掃描書。可以裁切、依檔名排序，做好後能傳到 Kobo 或 Apple Books。",
        tags: ["iOS開發", "EPUB", "PDF", "漫畫"],
        icon: "fas fa-book",
        liveUrl: "https://apps.apple.com/app/id6792299618",
        githubUrl: "#",
        featured: false,
        category: "工具應用"
    },
    {
        id: 7,
        title: "PhotoTone - 開拍前選好味道",
        description: "拍照前先選好色調。畫面上看到的味道，就是存進相簿的那一張。有清透、鮮豔、冷調、電影、底片，暗處自拍也能用螢幕補光。",
        tags: ["iOS開發", "相機", "色調", "攝影"],
        icon: "fas fa-camera",
        liveUrl: "https://apps.apple.com/app/id6833991771",
        githubUrl: "#",
        featured: false,
        category: "攝影應用"
    },
    {
        id: 8,
        title: "GPSHere - 海拔高度顯示",
        description: "即時顯示你所在位置的海拔高度。適合登山和戶外活動，想知道自己現在有多高時，打開就能看。",
        tags: ["iOS開發", "GPS", "海拔", "戶外"],
        icon: "fas fa-mountain",
        liveUrl: "https://apps.apple.com/app/id6756754479",
        githubUrl: "#",
        featured: false,
        category: "工具應用"
    },
    {
        id: 9,
        title: "easyHR - 睡眠心率監測",
        description: "給家人和日常用的 Apple Watch 心率監測，重點是睡覺時也看著。心跳過高或過低，手錶會震、iPhone 也會通知，還能做成 PDF 給家人看。僅供日常參考，不能取代醫生。",
        tags: ["SwiftUI", "Apple Watch", "HealthKit", "睡眠", "心率"],
        icon: "fas fa-bed",
        liveUrl: "https://apps.apple.com/app/id6802497480",
        githubUrl: "#",
        featured: false,
        category: "健康應用"
    },
    {
        id: 10,
        title: "聽見耳鳴",
        description: "讓旁邊的人聽見「只有你聽得到」的耳鳴大概是什麼聲音。可先做居家聽力篩檢，再模擬接近的耳鳴聲給家人或醫師聽。這不是醫療診斷。",
        tags: ["iOS開發", "聽力篩檢", "耳鳴模擬"],
        icon: "fas fa-headphones",
        liveUrl: "https://apps.apple.com/app/id6802038080",
        githubUrl: "#",
        featured: false,
        category: "健康應用"
    },
    {
        id: 11,
        title: "簡單記運動",
        description: "為每種運動設定每日目標，再分幾次按按鈕累加。今天看單項進度，日曆用顏色看有沒有達標，資料留在自己的 iPhone。",
        tags: ["iOS開發", "每日目標", "運動紀錄"],
        icon: "fas fa-dumbbell",
        liveUrl: "https://apps.apple.com/app/id6762070255",
        githubUrl: "#",
        featured: false,
        category: "健康應用"
    },
    {
        id: 12,
        title: "PassMemo - 帳號備忘",
        description: "把學校、遊戲、信箱的帳號密碼記在 iPhone，打開要用 Face ID。資料在自己的手機和 iCloud，開發者看不到你的密碼。",
        tags: ["iOS開發", "Face ID", "iCloud", "帳號備忘"],
        icon: "fas fa-key",
        liveUrl: "https://apps.apple.com/app/id6804719593",
        githubUrl: "#",
        featured: false,
        category: "工具應用"
    },
    {
        id: 13,
        title: "想唱歌單",
        description: "去 KTV 或坐遊覽車前，先把自己想唱的歌記下來。可以標今晚必唱、對唱和調性，也能把整份歌單匯出或匯入。",
        tags: ["SwiftUI", "iOS開發", "歌單", "KTV"],
        icon: "fas fa-microphone",
        liveUrl: "https://apps.apple.com/app/id6808842536",
        githubUrl: "#",
        featured: false,
        category: "生活應用"
    },
    {
        id: 14,
        title: "簡單便利貼",
        description: "用便利貼記待辦、購物和重要的事，到時間會提醒。每張可以換顏色，刪掉的還能從歷史找回，資料留在這支手機。",
        tags: ["iOS開發", "便利貼", "提醒", "本機儲存"],
        icon: "fas fa-note-sticky",
        liveUrl: "https://apps.apple.com/app/id6760608472",
        githubUrl: "#",
        featured: false,
        category: "效率應用"
    }
];

// DOM 元素
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navbar = document.getElementById('navbar');
const projectsGrid = document.getElementById('projects-grid');

// 導航功能
class Navigation {
    constructor() {
        this.init();
    }

    init() {
        this.setupMobileMenu();
        this.setupScrollEffect();
        this.setupSmoothScroll();
    }

    // 手機版導航選單
    setupMobileMenu() {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            this.toggleBurgerAnimation();
        });

        // 點擊導航連結時關閉選單
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                this.resetBurgerAnimation();
            });
        });

        // 點擊外部區域關閉選單
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                this.resetBurgerAnimation();
            }
        });
    }

    // 漢堡選單動畫
    toggleBurgerAnimation() {
        const bars = navToggle.querySelectorAll('.bar');
        bars[0].style.transform = navMenu.classList.contains('active') 
            ? 'rotate(-45deg) translate(-5px, 6px)' 
            : 'none';
        bars[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
        bars[2].style.transform = navMenu.classList.contains('active') 
            ? 'rotate(45deg) translate(-5px, -6px)' 
            : 'none';
    }

    resetBurgerAnimation() {
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    }

    // 滾動效果
    setupScrollEffect() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        });
    }

    // 平滑滾動
    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80; // 考慮導航欄高度
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// 項目管理
class ProjectManager {
    constructor() {
        this.projects = projects;
        this.init();
    }

    init() {
        this.renderProjects();
        this.setupIntersectionObserver();
    }

    // 渲染項目卡片
    renderProjects() {
        if (!projectsGrid) return;

        projectsGrid.innerHTML = this.projects.map(project => this.createProjectCard(project)).join('');
        
        // 添加動畫效果
        this.animateProjectCards();
    }

    // 創建項目卡片HTML
    createProjectCard(project) {
        return `
            <div class="project-card" data-project-id="${project.id}">
                <div class="project-image">
                    <i class="${project.icon}"></i>
                    ${project.featured ? '<div class="featured-badge">精選作品</div>' : ''}
                </div>
                <div class="project-info">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tags">
                        ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
                            <i class="fas fa-external-link-alt"></i>
                            查看作品
                        </a>
                        ${project.githubUrl !== '#' ? `
                            <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
                                <i class="fab fa-github"></i>
                                原始碼
                            </a>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    // 項目卡片動畫
    animateProjectCards() {
        const cards = document.querySelectorAll('.project-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 150);
        });
    }

    // 添加新項目的方法（供未來使用）
    addProject(projectData) {
        const newId = Math.max(...this.projects.map(p => p.id)) + 1;
        const newProject = {
            id: newId,
            ...projectData
        };
        
        this.projects.push(newProject);
        this.renderProjects();
        
        return newProject;
    }

    // 移除項目
    removeProject(projectId) {
        this.projects = this.projects.filter(p => p.id !== projectId);
        this.renderProjects();
    }

    // 更新項目
    updateProject(projectId, updateData) {
        const projectIndex = this.projects.findIndex(p => p.id === projectId);
        if (projectIndex !== -1) {
            this.projects[projectIndex] = { ...this.projects[projectIndex], ...updateData };
            this.renderProjects();
        }
    }

    // 交集觀察器（Intersection Observer）
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);

        // 觀察所有區塊
        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });
    }
}

// 工具函數
class Utils {
    // 節流函數
    static throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    // 防抖函數
    static debounce(func, wait, immediate) {
        let timeout;
        return function() {
            const context = this, args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }

    // 檢查元素是否在視窗中
    static isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
}

// 載入動畫
class LoadingAnimation {
    constructor() {
        this.init();
    }

    init() {
        // 頁面載入完成後移除載入動畫
        window.addEventListener('load', () => {
            this.hideLoading();
        });

        // 為了確保動畫效果，設定最小顯示時間
        setTimeout(() => {
            this.hideLoading();
        }, 1000);
    }

    hideLoading() {
        const loader = document.querySelector('.loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        }
    }
}

// 初始化應用程式
class App {
    constructor() {
        this.init();
    }

    init() {
        // 等待DOM載入完成
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.initializeComponents();
            });
        } else {
            this.initializeComponents();
        }
    }

    initializeComponents() {
        // 初始化各個組件
        new Navigation();
        new ProjectManager();
        new LoadingAnimation();

        // 添加全局樣式
        this.addGlobalStyles();

        // 初始化其他功能
        this.initializeFeatures();
    }

    addGlobalStyles() {
        // 添加載入動畫的CSS（如果需要）
        const style = document.createElement('style');
        style.textContent = `
            .fade-in-up {
                animation: fadeInUp 0.8s ease-out;
            }
            
            .featured-badge {
                position: absolute;
                top: 15px;
                right: 15px;
                background: linear-gradient(135deg, #f093fb, #f5576c);
                color: white;
                padding: 0.25rem 0.75rem;
                border-radius: 20px;
                font-size: 0.75rem;
                font-weight: 600;
                box-shadow: 0 2px 10px rgba(240, 147, 251, 0.3);
            }
            
            .loader {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: white;
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                transition: opacity 0.3s ease;
            }
        `;
        document.head.appendChild(style);
    }

    initializeFeatures() {
        // 添加鍵盤導航支援
        this.setupKeyboardNavigation();

        // 添加滾動到頂部按鈕
        this.setupScrollToTop();

        // 初始化其他互動功能
        this.setupInteractiveFeatures();
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                navMenu.classList.remove('active');
            }
        });
    }

    setupScrollToTop() {
        const scrollToTopBtn = document.createElement('button');
        scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollToTopBtn.className = 'scroll-to-top';
        scrollToTopBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border: none;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            box-shadow: var(--shadow);
            opacity: 0;
            visibility: hidden;
            transition: var(--transition);
            z-index: 999;
        `;

        document.body.appendChild(scrollToTopBtn);

        // 滾動事件
        window.addEventListener('scroll', Utils.throttle(() => {
            if (window.scrollY > 300) {
                scrollToTopBtn.style.opacity = '1';
                scrollToTopBtn.style.visibility = 'visible';
            } else {
                scrollToTopBtn.style.opacity = '0';
                scrollToTopBtn.style.visibility = 'hidden';
            }
        }, 100));

        // 點擊事件
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    setupInteractiveFeatures() {
        // 添加滑鼠視差效果
        document.addEventListener('mousemove', Utils.throttle((e) => {
            const cards = document.querySelectorAll('.project-card');
            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                if (x > 0 && x < rect.width && y > 0 && y < rect.height) {
                    const xRotate = (y - rect.height / 2) / 10;
                    const yRotate = (rect.width / 2 - x) / 10;
                    card.style.transform = `perspective(1000px) rotateX(${xRotate}deg) rotateY(${yRotate}deg) translateZ(10px)`;
                } else {
                    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
                }
            });
        }, 16));
    }
}

// 啟動應用程式
new App(); 