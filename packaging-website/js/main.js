/* ==========================================
   鼎昇包裝 - 全站共用 JavaScript
   ========================================== */

document.addEventListener('DOMContentLoaded', function () {

  // ---- 圖片替換：將 img-placeholder 換成真實圖片 ----
  const imgMap = [
    { keywords: ['瑞士捲 OPS', '瑞士捲透明', 'ops-swiss'], src: 'images/ops-swiss-roll.jpg' },
    { keywords: ['蛋糕天地蓋', '天地蓋', 'cake-dome'], src: 'images/cake-dome.jpg' },
    { keywords: ['伴手禮', '禮盒', 'gift'], src: 'images/gift-box.jpg' },
    { keywords: ['紙盒', '烘焙紙盒', 'paper-box', '紙盒與烘焙', '烘焙紙盒', '烘焙品牌紙盒', '食品紙盒', '伴手禮紙盒', '紙盒設計'], src: 'images/paper-boxes.jpg' },
    { keywords: ['工廠', '鼎昇包裝工廠', '工廠內部', '生產機台', '原料倉庫', '成品倉庫', 'factory'], src: 'images/factory-floor.jpg' },
    { keywords: ['塑膠包裝', 'OPS 高透明', 'PET 食品', 'OPS/PET', '多種塑膠', '各類食品', 'plastic-range', 'OPS 透明食品盒', 'PS 泡殼包裝', 'PET 食品包裝盒', 'PP 外帶餐盒', '蛋糕天地蓋示意', '客製化真空成型盒', '客製真空', '透明食品盒示意'], src: 'images/plastic-range.jpg' },
    { keywords: ['外帶', 'PP 外帶', '餐盒', 'takeout'], src: 'images/takeout-box.jpg' },
    { keywords: ['客製化', '流程', '設計', 'custom', '客製化塑膠', '客製化包裝工廠', '紙盒設計與生產'], src: 'images/custom-process.jpg' },
    { keywords: ['泡殼', 'PS 泡殼', 'PS 零售', 'blister'], src: 'images/blister-pack.jpg' },
    { keywords: ['倉庫', '存放', '出貨', 'warehouse'], src: 'images/warehouse.jpg' },
    { keywords: ['塑膠+紙盒', '整合包裝', '麵包 PET', 'PET 透明盒', '麵包連鎖'], src: 'images/ops-swiss-roll.jpg' },
    { keywords: ['甜點品牌透明', '甜點品牌展示', '透明展示盒'], src: 'images/cake-dome.jpg' },
  ];

  document.querySelectorAll('.img-placeholder').forEach(el => {
    const text = el.textContent.trim();
    const alt = el.getAttribute('aria-label') || '';
    const combined = text + ' ' + alt;
    for (const map of imgMap) {
      if (map.keywords.some(k => combined.includes(k))) {
        const img = document.createElement('img');
        img.src = (location.pathname.includes('/css/') || location.pathname.includes('/js/')) ? '../' + map.src : map.src;
        img.alt = alt || text;
        img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block;';
        img.loading = 'lazy';
        // Preserve height
        const h = el.style.height || (el.classList.contains('img-placeholder-lg') ? '340px' : el.classList.contains('img-placeholder-md') ? '260px' : '200px');
        el.style.height = h;
        el.style.padding = '0';
        el.style.background = 'none';
        el.innerHTML = '';
        el.appendChild(img);
        break;
      }
    }
  });

  // Hero 背景圖
  const hero = document.querySelector('.hero');
  if (hero) {
    const base = location.pathname.endsWith('index.html') || location.pathname.endsWith('/') ? '' : '';
    hero.style.backgroundImage = "linear-gradient(135deg, rgba(18,40,64,0.85) 0%, rgba(27,58,92,0.80) 60%, rgba(42,90,143,0.75) 100%), url('images/hero-bg.jpg')";
    hero.style.backgroundSize = 'cover';
    hero.style.backgroundPosition = 'center';
  }

  // ---- 漢堡選單 ----
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    // 點選連結後關閉
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // ---- 目前頁面 active 標記 ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-menu a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- FAQ Accordion ----
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const isOpen = btn.classList.contains('open');
      // 關閉同層所有
      const parent = btn.closest('.faq-list');
      if (parent) {
        parent.querySelectorAll('.faq-question').forEach(q => {
          q.classList.remove('open');
          if (q.nextElementSibling) q.nextElementSibling.classList.remove('open');
        });
      }
      if (!isOpen) {
        btn.classList.add('open');
        answer.classList.add('open');
      }
    });
  });

  // ---- 案例篩選 ----
  const filterTags = document.querySelectorAll('.filter-tag');
  const caseCards = document.querySelectorAll('.case-card[data-cat]');
  if (filterTags.length > 0) {
    filterTags.forEach(tag => {
      tag.addEventListener('click', () => {
        filterTags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
        const cat = tag.dataset.filter;
        caseCards.forEach(card => {
          if (cat === 'all') {
            card.style.display = '';
          } else {
            const cats = card.dataset.cat ? card.dataset.cat.split(',') : [];
            card.style.display = cats.includes(cat) ? '' : 'none';
          }
        });
      });
    });
  }

  // ---- FAQ 分類篩選 ----
  const faqFilterTags = document.querySelectorAll('.faq-filter-tag');
  const faqGroups = document.querySelectorAll('.faq-group[data-group]');
  if (faqFilterTags.length > 0) {
    faqFilterTags.forEach(tag => {
      tag.addEventListener('click', () => {
        faqFilterTags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
        const group = tag.dataset.group;
        faqGroups.forEach(g => {
          g.style.display = (group === 'all' || g.dataset.group === group) ? '' : 'none';
        });
      });
    });
  }

  // ---- 詢價表單送出 ----
  const inquiryForm = document.getElementById('inquiry-form');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const success = document.getElementById('form-success');
      if (success) {
        inquiryForm.style.display = 'none';
        success.style.display = 'block';
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // ---- 平滑滾動到錨點 ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = document.querySelector('.navbar') ? document.querySelector('.navbar').offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});
