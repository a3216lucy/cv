const contentEl = document.getElementById('content');
const toggleBtn = document.getElementById('lang-toggle');

const LANG_META = {
  zh: { htmlLang: 'zh-Hant', title: '賴奕書 Kimi Lai | 履歷', toggleLabel: 'EN' },
  en: { htmlLang: 'en', title: 'Kimi Lai | Resume', toggleLabel: '中' },
};

let currentLang = localStorage.getItem('cv-lang') || 'zh';

async function loadContent(lang) {
  try {
    const res = await fetch(`content/cv-${lang}.md`, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
    const md = await res.text();
    contentEl.innerHTML = marked.parse(md);
  } catch (err) {
    contentEl.innerHTML = `<p class="error">內容載入失敗，請確認是否透過本機伺服器開啟本頁（例如 <code>python3 -m http.server</code>），而非直接雙擊 index.html。</p>`;
    console.error(err);
    return;
  }

  const meta = LANG_META[lang];
  document.documentElement.lang = meta.htmlLang;
  document.title = meta.title;
  toggleBtn.textContent = meta.toggleLabel;

  currentLang = lang;
  localStorage.setItem('cv-lang', lang);
}

toggleBtn.addEventListener('click', () => {
  loadContent(currentLang === 'zh' ? 'en' : 'zh');
});

loadContent(currentLang);
