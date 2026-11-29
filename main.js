const apiKey = '9feb3d51e2c746dcbe6acb1acaff00b0';
const display = document.querySelector('.display');
const textInput = document.querySelector('.text');
const form = document.querySelector('.form');
const countrySelect = document.getElementById('countrySelect');
const newsTicker = document.getElementById('newsTicker');
const feedTitle = document.getElementById('feedTitle');
const articleCount = document.getElementById('articleCount');

let currentArticles = [];
let savedArticles = JSON.parse(localStorage.getItem('pulseSavedNews')) || [];
let activeSpeechIndex = null;

// --- Utility Helpers ---

function timeAgo(dateString) {
  if (!dateString) return 'Recent';
  const seconds = Math.floor((new Date() - new Date(dateString)) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function estimateReadTime(text) {
  const words = text ? text.trim().split(/\s+/).length : 0;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

function renderSkeletons(count = 8) {
  display.innerHTML = Array(count).fill('<div class="skeleton-card"></div>').join('');
}

// --- Main Fetch Logic ---

async function fetchNews(query = '') {
  stopSpeech();
  renderSkeletons(8);

  const country = countrySelect.value;
  const countryName = countrySelect.options[countrySelect.selectedIndex].text;
  
  let url = `https://api.worldnewsapi.com/search-news?language=en&number=16`;
  if (query.trim()) {
    url += `&text=${encodeURIComponent(query.trim())}`;
  }
  if (country) {
    url += `&source-country=${country}`;
  }
  // Fallback if both query and country are empty (Global top news)
  if (!query.trim() && !country) {
    url += `&text=world`;
  }

  feedTitle.textContent = query.trim()
    ? `Results for "${query}" (${countryName})`
    : `Top Headlines — ${countryName}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { 'x-api-key': apiKey }
    });

    if (!response.ok) {
      if (response.status === 402 || response.status === 429) {
        throw new Error('API daily quota limit reached (50 requests/day).');
      }
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    currentArticles = data.news || (data.top_news ? data.top_news.flatMap(tn => tn.news) : []);

    display.innerHTML = '';
    articleCount.textContent = `${currentArticles.length} Stories`;

    if (!currentArticles || currentArticles.length === 0) {
      display.innerHTML = '<p style="color: white; text-align: center; grid-column: 1/-1;">No news articles found for this filter. Try another keyword or region!</p>';
      newsTicker.innerHTML = '<span>No headlines available for current filter.</span>';
      return;
    }

    // Update Live Ticker
    const headlines = currentArticles.slice(0, 8).map(a => `⚡ ${a.title}`).join('   •   ');
    newsTicker.innerHTML = `<span>${headlines}</span>`;

    // Render Cards
    currentArticles.forEach((article, index) => {
      const newsCard = document.createElement('div');
      newsCard.className = 'news-card';
      newsCard.style.animationDelay = `${index * 0.05}s`;

      const fullText = article.text || article.summary || 'No detailed content available.';
      const shortText = fullText.length > 180 ? fullText.substring(0, 180) + '...' : fullText;
      const needsToggle = fullText.length > 180;
      const isBookmarked = savedArticles.some(item => item.url === article.url);
      const authorName = article.authors
        ? (Array.isArray(article.authors) ? article.authors.join(', ') : article.authors)
        : (article.author || 'News Desk');

      const fallbackImg = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=60';

      newsCard.innerHTML = `
        <div>
          <div class="card-img-wrap">
            <img 
              src="${article.image || fallbackImg}" 
              data-full="${article.image || fallbackImg}" 
              onerror="this.onerror=null;this.src='${fallbackImg}';"
              class="clickable-image" 
              alt="News Preview"
            >
            <div class="card-badges">
              <span class="meta-badge">🕒 ${timeAgo(article.publish_date)}</span>
              <span class="meta-badge">📖 ${estimateReadTime(fullText)}</span>
            </div>
          </div>

          <div class="card-actions-bar">
            <button class="action-btn ${isBookmarked ? 'bookmarked' : ''}" onclick="toggleBookmark(${index}, this)">
              ${isBookmarked ? '★ Saved' : '☆ Save'}
            </button>
            <button class="action-btn" id="speak-btn-${index}" onclick="toggleSpeech(${index})">
              🔊 Listen
            </button>
            <button class="action-btn" onclick="shareArticle(${index})">
              🔗 Share
            </button>
          </div>

          <h3>${article.title || 'Untitled'}</h3>
          
          <p class="news-text" id="text-${index}">
            <span class="snippet-text">${shortText}</span>
            ${needsToggle ? `<span class="full-text" style="display:none;">${fullText}</span>` : ''}
          </p>

          ${needsToggle ? `<button class="read-more-btn" onclick="toggleReadMore(${index})">Read More</button>` : ''}
        </div>
        
        <div class="card-footer">
          <small title="${authorName}">By: ${authorName}</small>
          ${article.url ? `<a href="${article.url}" target="_blank" rel="noopener noreferrer" class="source-link">Full Story ↗</a>` : ''}
        </div>
      `;
      display.appendChild(newsCard);
    });

  } catch (error) {
    console.error('Error fetching news:', error);
    display.innerHTML = `<p style="color: #FFD700; text-align: center; grid-column: 1/-1;">Failed to load news: ${error.message}</p>`;
  }
}

// --- Read More Toggle ---
window.toggleReadMore = function(index) {
  const textContainer = document.getElementById(`text-${index}`);
  const snippet = textContainer.querySelector('.snippet-text');
  const full = textContainer.querySelector('.full-text');
  const button = textContainer.nextElementSibling;

  if (full.style.display === 'none') {
    full.style.display = 'inline';
    snippet.style.display = 'none';
    button.textContent = 'Show Less';
  } else {
    full.style.display = 'none';
    snippet.style.display = 'inline';
    button.textContent = 'Read More';
  }
};

// --- Text-to-Speech Feature ---
function stopSpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (activeSpeechIndex !== null) {
    const oldBtn = document.getElementById(`speak-btn-${activeSpeechIndex}`);
    if (oldBtn) {
      oldBtn.classList.remove('speaking');
      oldBtn.innerHTML = '🔊 Listen';
    }
    activeSpeechIndex = null;
  }
}

window.toggleSpeech = function(index) {
  if (!('speechSynthesis' in window)) {
    showToast('Text-to-speech not supported in this browser.');
    return;
  }

  if (activeSpeechIndex === index) {
    stopSpeech();
    return;
  }

  stopSpeech();
  const article = currentArticles[index];
  const utterance = new SpeechSynthesisUtterance(`${article.title}. ${article.text || article.summary || ''}`);
  utterance.rate = 1.05;

  const btn = document.getElementById(`speak-btn-${index}`);
  btn.classList.add('speaking');
  btn.innerHTML = '⏹ Stop';
  activeSpeechIndex = index;

  utterance.onend = () => stopSpeech();
  window.speechSynthesis.speak(utterance);
};

// --- Share Feature ---
window.shareArticle = async function(index) {
  const article = currentArticles[index];
  if (navigator.share && article.url) {
    try {
      await navigator.share({
        title: article.title,
        text: article.summary || article.title,
        url: article.url
      });
    } catch (err) {
      // User cancelled share
    }
  } else if (article.url) {
    navigator.clipboard.writeText(`${article.title} — ${article.url}`);
    showToast('Article link copied to clipboard!');
  }
};

// --- Bookmarks Feature ---
function updateBookmarksUI() {
  document.getElementById('savedCount').textContent = savedArticles.length;
  const list = document.getElementById('bookmarksList');

  if (savedArticles.length === 0) {
    list.innerHTML = '<p class="empty-msg">No saved articles yet. Click ☆ on any card to bookmark it!</p>';
    return;
  }

  list.innerHTML = savedArticles.map((item, idx) => `
    <div class="saved-item">
      <h4>${item.title}</h4>
      <div class="saved-item-actions">
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="source-link">Open Story ↗</a>
        <button class="remove-saved" onclick="removeSaved(${idx})">Remove</button>
      </div>
    </div>
  `).join('');
}

window.toggleBookmark = function(index, btnElement) {
  const article = currentArticles[index];
  const existingIndex = savedArticles.findIndex(item => item.url === article.url);

  if (existingIndex > -1) {
    savedArticles.splice(existingIndex, 1);
    btnElement.classList.remove('bookmarked');
    btnElement.innerHTML = '☆ Save';
    showToast('Removed from Saved Articles');
  } else {
    savedArticles.unshift({
      title: article.title,
      url: article.url
    });
    btnElement.classList.add('bookmarked');
    btnElement.innerHTML = '★ Saved';
    showToast('Article saved!');
  }

  localStorage.setItem('pulseSavedNews', JSON.stringify(savedArticles));
  updateBookmarksUI();
};

window.removeSaved = function(idx) {
  savedArticles.splice(idx, 1);
  localStorage.setItem('pulseSavedNews', JSON.stringify(savedArticles));
  updateBookmarksUI();
  fetchNews(textInput.value); // Refresh star states on visible cards
};

// Drawer Open/Close
const drawer = document.getElementById('bookmarksDrawer');
const backdrop = document.getElementById('drawerBackdrop');

document.getElementById('openBookmarksBtn').addEventListener('click', () => {
  drawer.classList.add('open');
  backdrop.classList.add('open');
});

function closeDrawer() {
  drawer.classList.remove('open');
  backdrop.classList.remove('open');
}
document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
backdrop.addEventListener('click', closeDrawer);

// --- Category Pills & Navigation ---
document.getElementById('categoryBar').addEventListener('click', (e) => {
  if (e.target.classList.contains('cat-pill')) {
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
    e.target.classList.add('active');
    const query = e.target.getAttribute('data-query');
    textInput.value = query;
    fetchNews(query);
  }
});

countrySelect.addEventListener('change', () => {
  fetchNews(textInput.value);
});

window.resetHome = function() {
  textInput.value = '';
  countrySelect.value = 'ke';
  document.querySelectorAll('.cat-pill').forEach((p, i) => p.classList.toggle('active', i === 0));
  fetchNews('');
};

// --- Initial Load & Form Submit ---
document.addEventListener('DOMContentLoaded', () => {
  updateBookmarksUI();
  fetchNews();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  fetchNews(textInput.value);
});

// --- Image Modal & Back to Top ---
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const closeModal = document.getElementById('closeModal');
const backToTopBtn = document.getElementById('backToTop');

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('clickable-image')) {
    modalImg.src = e.target.getAttribute('data-full');
    modal.style.display = 'flex';
  }
});

closeModal.addEventListener('click', () => modal.style.display = 'none');
modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

window.addEventListener('scroll', () => {
  backToTopBtn.style.display = window.scrollY > 400 ? 'block' : 'none';
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
