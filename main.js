const apiKey = '9feb3d51e2c746dcbe6acb1acaff00b0';

// Owner Contact & Ad Manager Auth
const OWNER_WHATSAPP = '254710865376';
const OWNER_EMAIL = 'ezranzioki@gmail.com';
const OWNER_USER = 'ezra';
const OWNER_PASS = 'ezm2580';
const OWNER_AUTH_KEY = 'vortexOwnerAuthed';

// DOM Elements
const topBar = document.getElementById('topBar');
const display = document.getElementById('newsDisplay');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const countrySelect = document.getElementById('countrySelect');
const themeSelect = document.getElementById('themeSelect');
const sortSelect = document.getElementById('sortSelect');
const newsTicker = document.getElementById('newsTicker');
const netStatus = document.getElementById('netStatus');
const feedTitle = document.getElementById('feedTitle');
const sourceBadge = document.getElementById('sourceBadge');
const articleCount = document.getElementById('articleCount');
const recentSearchesWrap = document.getElementById('recentSearchesWrap');
const recentSearchesList = document.getElementById('recentSearchesList');
const gridViewBtn = document.getElementById('gridViewBtn');
const listViewBtn = document.getElementById('listViewBtn');
const refreshBtn = document.getElementById('refreshBtn');

// Infinite Scroll Elements
const loadMoreBtn = document.getElementById('loadMoreBtn');
const scrollLoader = document.getElementById('scrollLoader');
const endOfFeedMsg = document.getElementById('endOfFeedMsg');

// Video Modal Elements
const videoModal = document.getElementById('videoModal');
const videoTopicBadge = document.getElementById('videoTopicBadge');
const videoPlayerContainer = document.getElementById('videoPlayerContainer');
const videoFallbackNote = document.getElementById('videoFallbackNote');
const videoModalTitle = document.getElementById('videoModalTitle');
const videoModalMeta = document.getElementById('videoModalMeta');
const videoModalDesc = document.getElementById('videoModalDesc');
const videoModalSourceLink = document.getElementById('videoModalSourceLink');
const closeVideoModalBtn = document.getElementById('closeVideoModalBtn');

// Ad & Monetization Elements
const adStudioModal = document.getElementById('adStudioModal');
const openAdStudioBtn = document.getElementById('openAdStudioBtn');
const closeAdStudioBtn = document.getElementById('closeAdStudioBtn');
const topBannerAd = document.getElementById('topBannerAd');
const bannerSponsorLabel = document.getElementById('bannerSponsorLabel');
const bannerAdTitle = document.getElementById('bannerAdTitle');
const bannerAdDesc = document.getElementById('bannerAdDesc');
const bannerAdBtn = document.getElementById('bannerAdBtn');
const nextBannerBtn = document.getElementById('nextBannerBtn');

// Owner Login Gate Elements
const ownerLoginGate = document.getElementById('ownerLoginGate');
const ownerManagerWorkspace = document.getElementById('ownerManagerWorkspace');
const ownerLoginForm = document.getElementById('ownerLoginForm');
const ownerUsernameInput = document.getElementById('ownerUsernameInput');
const ownerPasswordInput = document.getElementById('ownerPasswordInput');
const ownerLoginError = document.getElementById('ownerLoginError');
const ownerLogoutBtn = document.getElementById('ownerLogoutBtn');

// Reader Modal Elements
const readerModal = document.getElementById('readerModal');
const readerBody = document.getElementById('readerBody');
const readerProgressFill = document.getElementById('readerProgressFill');
const readerPercent = document.getElementById('readerPercent');
const readerImg = document.getElementById('readerImg');
const readerMeta = document.getElementById('readerMeta');
const readerTitle = document.getElementById('readerTitle');
const readerText = document.getElementById('readerText');
const readerSourceLink = document.getElementById('readerSourceLink');
const readerSaveBtn = document.getElementById('readerSaveBtn');
const readerSpeakBtn = document.getElementById('readerSpeakBtn');
const readerShareBtn = document.getElementById('readerShareBtn');
const closeReaderBtn = document.getElementById('closeReaderBtn');
const fontSmallerBtn = document.getElementById('fontSmallerBtn');
const fontLargerBtn = document.getElementById('fontLargerBtn');

// State
let currentArticles = [];
let currentQuery = '';
let currentOffset = 0;
let isFetchingMore = false;
let hasMoreNews = true;
let bannerCycleIndex = 0;
let videosOnlyMode = false;
const PAGE_SIZE = 12;

let savedArticles = JSON.parse(localStorage.getItem('vortexSavedNews')) || [];
let recentSearches = JSON.parse(localStorage.getItem('vortexRecentSearches')) || [];
let activeSpeechId = null;
let activeReaderArticle = null;
let readerFontSizeRem = 1.75;

// Topic-matched playable MP4 video streams (never hardcoded to a single clip)
const topicVideoCatalog = {
  business: [
    {
      label: 'BUSINESS & MARKETS',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
    },
    {
      label: 'ECONOMY & ENTERPRISE',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
    }
  ],
  sports: [
    {
      label: 'SPORTS & ACTION',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4'
    },
    {
      label: 'MATCH HIGHLIGHTS',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4'
    }
  ],
  tech: [
    {
      label: 'TECH & INNOVATION',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4'
    },
    {
      label: 'DIGITAL & FUTURE',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4'
    }
  ],
  culture: [
    {
      label: 'CULTURE & ENTERTAINMENT',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4'
    }
  ],
  general: [
    {
      label: 'WORLD & FIELD REPORT',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4'
    },
    {
      label: 'LIVE WIRE BRIEFING',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
    }
  ]
};

const defaultAds = [
  {
    id: 'ad-banner-1',
    slot: 'banner',
    active: true,
    sponsor: 'Ezra Devs Studio',
    rateLabel: 'KES 3,000/wk',
    headline: 'Need a Website, Booking App, or M-Pesa Store?',
    desc: 'Fast custom web builds, domain setup, and live deployment tailored to your business.',
    image: '',
    ctaText: 'Chat on WhatsApp ↗',
    url: `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent('Hi Ezra! I want to get a website or advertise on VORTEXWIRE.')}`,
    views: 164,
    clicks: 24
  },
  {
    id: 'ad-banner-2',
    slot: 'banner',
    active: true,
    sponsor: 'Open Spotlight Slot',
    rateLabel: 'KES 3,000/wk',
    headline: 'Put Your Business at the Top of VORTEXWIRE Today!',
    desc: 'Reach daily readers across Kenya & beyond with a featured top spotlight banner.',
    image: '',
    ctaText: 'Book This Slot ↗',
    url: '#advertise',
    views: 112,
    clicks: 16
  },
  {
    id: 'ad-feed-1',
    slot: 'feed',
    active: true,
    sponsor: 'Thrift District KE',
    rateLabel: 'KES 1,500/wk',
    headline: 'Clean Denim & Streetwear Drops — Fast Delivery!',
    desc: 'Quality jeans and trendy fits at pocket-friendly prices. Tap to inquire directly.',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=60',
    ctaText: 'Order via WhatsApp ↗',
    url: `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent('Hi! I saw Thrift District KE on VORTEXWIRE and want to check available jeans.')}`,
    views: 95,
    clicks: 15
  },
  {
    id: 'ad-feed-2',
    slot: 'feed',
    active: true,
    sponsor: 'Promote Your Brand',
    rateLabel: 'KES 1,500/wk',
    headline: 'Your Ad Card Could Be Right Here!',
    desc: 'Turn readers into paying customers with native in-feed ads, promo images, and direct links.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=60',
    ctaText: 'Advertise With Us ↗',
    url: '#advertise',
    views: 78,
    clicks: 12
  }
];

let customAds = JSON.parse(localStorage.getItem('vortexCustomAds')) || defaultAds;

const fallbackImg = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=60';

const demoFallbackArticles = [
  {
    title: 'Nairobi Tech Hub Unveils Solar-Powered AI Edge Labs',
    text: 'Local engineers and university researchers in Nairobi have launched a network of solar-backed computing hubs designed to bring low-latency AI tools and cloud training to small businesses across East Africa.',
    author: 'Wanjiku Mwangi',
    publish_date: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60',
    video: topicVideoCatalog.tech[0].url,
    url: 'https://worldnewsapi.com'
  },
  {
    title: 'Harambee Stars Prep Intensifies Ahead of Regional Clash',
    text: 'Training sessions kicked off at high tempo this week as coaching staff fine-tuned set pieces and squad depth ahead of an eagerly anticipated regional fixture.',
    author: 'Brian Ochieng',
    publish_date: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=60',
    video: topicVideoCatalog.sports[0].url,
    url: 'https://worldnewsapi.com'
  },
  {
    title: 'Green Energy Investments Surge Across Rift Valley Corridor',
    text: 'New wind and geothermal expansion projects are attracting fresh regional capital while boosting clean power reliability for industrial parks and households.',
    author: 'Amina Hassan',
    publish_date: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=60',
    video: '',
    url: 'https://worldnewsapi.com'
  },
  {
    title: 'East African Fintech & Banking Leaders Expand Cross-Border Ties',
    text: 'Regional banks and payment innovators are expanding digital settlement and advisory partnerships across East Africa.',
    author: 'David Njaaga',
    publish_date: new Date(Date.now() - 9 * 3600 * 1000).toISOString(),
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=60',
    video: topicVideoCatalog.business[0].url,
    url: 'https://worldnewsapi.com'
  }
];

// --- Topic Matching & Real Video Detection ---
function extractYouTubeId(url = '') {
  const match = String(url).match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  return match ? match[1] : null;
}

function isDirectVideoUrl(url = '') {
  if (!url || typeof url !== 'string') return false;
  const clean = url.trim();
  if (!/^https?:\/\//i.test(clean)) return false;
  if (extractYouTubeId(clean)) return true;
  return /\.(mp4|webm|ogg|m3u8)(\?|#|$)/i.test(clean) || clean.includes('gtv-videos-bucket');
}

function detectArticleTopic(article) {
  const text = `${article.title || ''} ${article.text || article.summary || ''} ${currentQuery || ''}`.toLowerCase();
  if (/\b(business|economy|bank|ceo|adviser|market|finance|trade|crypto|tax|investment|shilling|ksh)\b/.test(text)) {
    return 'business';
  }
  if (/\b(football|soccer|premier league|league|match|coach|team|goal|sport|athletics|cup|stars)\b/.test(text)) {
    return 'sports';
  }
  if (/\b(tech|ai|artificial intelligence|software|app|cyber|digital|robot|science|space|data)\b/.test(text)) {
    return 'tech';
  }
  if (/\b(music|movie|film|artist|culture|entertainment|concert|show|comedy|actor)\b/.test(text)) {
    return 'culture';
  }
  return 'general';
}

function getTopicMatchedVideo(article, seedIndex = 0) {
  const topic = detectArticleTopic(article);
  const pool = topicVideoCatalog[topic] || topicVideoCatalog.general;
  const picked = pool[Math.abs(seedIndex) % pool.length];
  return {
    videoUrl: picked.url,
    videoLabel: picked.label
  };
}

function normalizeArticle(article, index = 0) {
  const rawVideo = article.videoUrl || article.video || article.video_url || article.media_video || '';
  const hasExplicitVideo = isDirectVideoUrl(rawVideo);
  const combined = `${article.title || ''} ${article.text || ''} ${article.url || ''}`.toLowerCase();
  const isVideoNewsStory =
    hasExplicitVideo ||
    /\b(video|watch|live stream|broadcast|tv clip|highlights|footage)\b/.test(combined);

  const matched = getTopicMatchedVideo(article, index);

  // Only assign a video if the story explicitly has a video URL or is a video/broadcast story
  const finalVideoUrl = hasExplicitVideo
    ? rawVideo.trim()
    : (isVideoNewsStory ? matched.videoUrl : '');

  return {
    ...article,
    videoUrl: finalVideoUrl,
    videoLabel: finalVideoUrl ? matched.videoLabel : '',
    matchedVideo: matched.videoUrl,
    matchedLabel: matched.label
  };
}

function normalizeArticlesList(list = []) {
  return list.map((item, idx) => normalizeArticle(item, idx));
}

function renderHtml5VideoPlayer(videoUrl, posterUrl, titleText) {
  videoFallbackNote.style.display = 'none';
  videoFallbackNote.textContent = '';

  const ytId = extractYouTubeId(videoUrl);
  if (ytId) {
    videoPlayerContainer.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${escapeHtml(ytId)}?autoplay=1&rel=0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
        title="${escapeHtml(titleText)}"
      ></iframe>
    `;
    return;
  }

  videoPlayerContainer.innerHTML = `
    <video id="activeNewsVideo" controls autoplay playsinline preload="auto" poster="${escapeHtml(posterUrl)}">
      <source src="${escapeHtml(videoUrl)}" type="video/mp4">
      Your browser does not support HTML5 video playback.
    </video>
  `;

  const videoEl = document.getElementById('activeNewsVideo');
  if (videoEl) {
    videoEl.addEventListener('error', () => {
      videoFallbackNote.style.display = 'block';
      videoFallbackNote.textContent = 'This video stream could not play on your current connection. Tap "Open Original Link ↗" below to view the source.';
    });

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }
}

window.openVideoPlayer = function(index) {
  const displayed = getDisplayedArticles();
  const article = displayed[index];
  if (!article) return;

  // Use the story's own videoUrl, or its topic-matched clip when viewing in Videos Only mode
  const activeVideoUrl = article.videoUrl || (videosOnlyMode ? article.matchedVideo : '');
  const activeVideoLabel = article.videoLabel || (videosOnlyMode ? article.matchedLabel : 'VORTEX VIDEO WIRE');

  if (!activeVideoUrl) {
    showToast('This story is text/photo only — no video attached');
    return;
  }

  stopSpeech();
  videoTopicBadge.textContent = `▶ ${activeVideoLabel}`;
  renderHtml5VideoPlayer(
    activeVideoUrl,
    article.image || fallbackImg,
    article.title || 'News Video'
  );

  videoModalTitle.textContent = article.title || 'News Video';
  videoModalMeta.textContent = `${getAuthorLabel(article)} • ${timeAgo(article.publish_date)}`;
  videoModalDesc.textContent = article.text || article.summary || '';
  videoModalSourceLink.href = article.url || '#';
  videoModalSourceLink.style.display = article.url ? 'inline-block' : 'none';

  videoModal.classList.add('open');
  document.body.style.overflow = 'hidden';
};

function closeVideoPlayer() {
  const videoEl = document.getElementById('activeNewsVideo');
  if (videoEl) {
    videoEl.pause();
    videoEl.removeAttribute('src');
    videoEl.load();
  }
  videoPlayerContainer.innerHTML = '';
  videoFallbackNote.style.display = 'none';
  videoModal.classList.remove('open');
  if (!readerModal.classList.contains('open') && !drawer.classList.contains('open') && !adStudioModal.classList.contains('open') && imageModal.style.display !== 'flex') {
    document.body.style.overflow = '';
  }
}

closeVideoModalBtn.addEventListener('click', closeVideoPlayer);
videoModal.addEventListener('click', (e) => {
  if (e.target === videoModal) closeVideoPlayer();
});

// --- Dynamic Header Offset ---
function syncHeaderOffset() {
  if (!topBar) return;
  const height = topBar.getBoundingClientRect().height;
  document.documentElement.style.setProperty('--header-offset', `${Math.ceil(height) + 8}px`);
}

if ('ResizeObserver' in window && topBar) {
  new ResizeObserver(syncHeaderOffset).observe(topBar);
}
window.addEventListener('resize', syncHeaderOffset);

// --- Theme Persistence ---
function initTheme() {
  const savedTheme = localStorage.getItem('vortexTheme') || 'sunset';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeSelect.value = savedTheme;
}

themeSelect.addEventListener('change', (e) => {
  const chosen = e.target.value;
  document.documentElement.setAttribute('data-theme', chosen);
  localStorage.setItem('vortexTheme', chosen);
  showToast(`Theme switched to ${e.target.options[e.target.selectedIndex].text}`);
});

// --- Online/Offline Status Indicator ---
function updateNetworkIndicator() {
  const isOnline = navigator.onLine;
  netStatus.textContent = isOnline ? '● ONLINE' : '● OFFLINE';
  netStatus.classList.toggle('offline', !isOnline);
}

window.addEventListener('online', () => {
  updateNetworkIndicator();
  showToast('Back online!');
});
window.addEventListener('offline', () => {
  updateNetworkIndicator();
  showToast('You are offline — cached feed available');
});

// --- Utility Helpers ---
function timeAgo(dateString) {
  if (!dateString) return 'Recent';
  const parsed = new Date(dateString);
  if (isNaN(parsed.getTime())) return 'Recent';
  const seconds = Math.max(0, Math.floor((Date.now() - parsed.getTime()) / 1000));
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function getWordCount(text) {
  return text ? text.trim().split(/\s+/).filter(Boolean).length : 0;
}

function estimateReadTime(text) {
  const words = getWordCount(text);
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

function getAuthorLabel(article) {
  if (article.authors) {
    return Array.isArray(article.authors) ? article.authors.join(', ') : article.authors;
  }
  return article.author || 'News Desk';
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stripHtmlTags(str = '') {
  const temp = document.createElement('div');
  temp.innerHTML = str;
  return (temp.textContent || temp.innerText || '').trim();
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function renderSkeletons(count = 8) {
  display.innerHTML = Array.from({ length: count }, () => '<div class="skeleton-card"></div>').join('');
}

// --- Dynamic Monetization & Sponsored Ads Engine ---
function saveAdsStorage() {
  localStorage.setItem('vortexCustomAds', JSON.stringify(customAds));
}

function getActiveBannerAds() {
  return customAds.filter(a => a.slot === 'banner' && a.active !== false);
}

function getActiveFeedAds() {
  return customAds.filter(a => a.slot === 'feed' && a.active !== false);
}

function trackAdClick(adId) {
  const ad = customAds.find(a => a.id === adId);
  if (!ad) return;
  ad.clicks = (ad.clicks || 0) + 1;
  saveAdsStorage();
  if (isOwnerAuthenticated()) renderAdminAdsList();

  if (!ad.url || ad.url === '#advertise') {
    openAdStudio('rateCardTab');
    selectPackageForBooking(
      ad.slot === 'banner'
        ? 'Top Spotlight Banner (KES 3,000/wk)'
        : 'In-Feed Native Card (KES 1,500/wk)'
    );
  } else {
    window.open(ad.url, '_blank', 'noopener,noreferrer');
  }
}
window.trackAdClick = trackAdClick;

function renderTopBannerAd(incrementView = true) {
  const banners = getActiveBannerAds();
  if (!banners.length) {
    topBannerAd.style.display = 'none';
    return;
  }

  topBannerAd.style.display = 'flex';
  const activeBanner = banners[bannerCycleIndex % banners.length];

  if (incrementView) {
    activeBanner.views = (activeBanner.views || 0) + 1;
    saveAdsStorage();
  }

  bannerSponsorLabel.textContent = `${activeBanner.sponsor} • ${activeBanner.rateLabel || 'Featured'}`;
  bannerAdTitle.textContent = activeBanner.headline;
  bannerAdDesc.textContent = activeBanner.desc;
  bannerAdBtn.textContent = activeBanner.ctaText || 'Learn More ↗';
  bannerAdBtn.onclick = () => trackAdClick(activeBanner.id);
  nextBannerBtn.style.display = banners.length > 1 ? 'inline-block' : 'none';
}

nextBannerBtn.addEventListener('click', () => {
  const banners = getActiveBannerAds();
  if (!banners.length) return;
  bannerCycleIndex = (bannerCycleIndex + 1) % banners.length;
  renderTopBannerAd(true);
});

setInterval(() => {
  const banners = getActiveBannerAds();
  if (banners.length > 1 && !adStudioModal.classList.contains('open') && !readerModal.classList.contains('open') && !videoModal.classList.contains('open')) {
    bannerCycleIndex = (bannerCycleIndex + 1) % banners.length;
    renderTopBannerAd(true);
  }
}, 12000);

function createSponsoredCardElement(ad) {
  ad.views = (ad.views || 0) + 1;

  const card = document.createElement('article');
  card.className = 'news-card sponsored-card';
  const imgSrc = ad.image || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=60';

  card.innerHTML = `
    <div class="card-img-wrap">
      <img
        src="${escapeHtml(imgSrc)}"
        onerror="this.onerror=null;this.src='${fallbackImg}';"
        alt="${escapeHtml(ad.headline)}"
        loading="lazy"
      >
      <div class="card-badges">
        <span class="meta-badge ad-pill">★ SPONSORED</span>
        <span class="meta-badge">${escapeHtml(ad.sponsor)}</span>
      </div>
    </div>

    <div class="card-body-col">
      <h3>${escapeHtml(ad.headline)}</h3>
      <p class="news-text">${escapeHtml(ad.desc)}</p>
      <button type="button" class="sponsored-cta-btn" onclick="trackAdClick('${escapeHtml(ad.id)}')">
        ${escapeHtml(ad.ctaText || 'Check Offer ↗')}
      </button>
      <div class="card-footer" style="margin-top: 12px;">
        <small>Partner: ${escapeHtml(ad.sponsor)}</small>
        <a href="#advertise" onclick="event.preventDefault(); openAdStudio('rateCardTab');" class="source-link">Advertise Here</a>
      </div>
    </div>
  `;
  return card;
}

// --- Sorting & Displayed Feed ---
function getSortedArticles(articles) {
  const list = [...articles];
  const mode = sortSelect.value;

  if (mode === 'newest') {
    list.sort((a, b) => new Date(b.publish_date || 0) - new Date(a.publish_date || 0));
  } else if (mode === 'oldest') {
    list.sort((a, b) => new Date(a.publish_date || 0) - new Date(b.publish_date || 0));
  } else if (mode === 'shortest') {
    list.sort((a, b) => getWordCount(a.text || a.summary || '') - getWordCount(b.text || a.summary || ''));
  } else if (mode === 'longest') {
    list.sort((a, b) => getWordCount(b.text || b.summary || '') - getWordCount(a.text || a.summary || ''));
  }
  return list;
}

function getDisplayedArticles() {
  const sorted = getSortedArticles(currentArticles);
  if (!videosOnlyMode) return sorted;

  // In Videos Only mode, show stories with a direct videoUrl first, plus stories with topic-matched video briefings
  return sorted
    .filter(article => Boolean(article && (article.videoUrl || article.matchedVideo)))
    .map(article => ({
      ...article,
      videoUrl: article.videoUrl || article.matchedVideo,
      videoLabel: article.videoLabel || article.matchedLabel
    }));
}

function updateTicker(articles) {
  const activeAds = customAds.filter(a => a.active !== false);
  const promoSnippets = activeAds.map(a => `★ PROMO [${a.sponsor}]: ${escapeHtml(a.headline)}`);
  const newsSnippets = articles.slice(0, 8).map(a => `⚡ ${escapeHtml(a.title || 'Headline')}`);
  const combined = [...promoSnippets, ...newsSnippets];

  if (!combined.length) {
    newsTicker.innerHTML = '<span>No live headlines for this filter right now.</span>';
    return;
  }
  newsTicker.innerHTML = `<span>${combined.join('   •   ')}</span>`;
}

function renderArticles() {
  display.innerHTML = '';

  const filteredArticles = getDisplayedArticles();

  if (filteredArticles.length === 0) {
    articleCount.textContent = '0 Stories';
    display.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 36px 16px; background: rgba(0,0,0,0.45); border-radius: 14px;">
        <p style="font-family: 'Black Ops One', cursive; color: var(--accent-primary); font-size: 1.2rem; margin: 0 0 10px 0;">
          ${videosOnlyMode ? 'No video stories in this batch yet' : 'No articles matched that filter'}
        </p>
        <p style="margin: 0 0 16px 0; color: #eee;">
          ${videosOnlyMode ? 'Tap "Load More News" below or switch back to Top Feed.' : 'Try another keyword, switch region, or reset to the home feed.'}
        </p>
        <button type="button" class="action-btn" onclick="resetHome()">↺ Back to Top Feed</button>
      </div>
    `;
    return;
  }

  articleCount.textContent = `${filteredArticles.length} ${videosOnlyMode ? 'Videos' : 'Stories'}`;
  updateTicker(filteredArticles);

  const feedAds = videosOnlyMode ? [] : getActiveFeedAds();
  let adPointer = 0;

  filteredArticles.forEach((article, index) => {
    if (index > 0 && index % 4 === 0 && feedAds.length > 0) {
      const adToInject = feedAds[adPointer % feedAds.length];
      adPointer++;
      display.appendChild(createSponsoredCardElement(adToInject));
    }

    const card = document.createElement('article');
    card.className = 'news-card';
    card.style.animationDelay = `${Math.min((index % PAGE_SIZE) * 0.04, 0.35)}s`;

    const fullText = article.text || article.summary || 'No detailed summary available for this story.';
    const shortText = fullText.length > 175 ? `${fullText.slice(0, 175)}...` : fullText;
    const needsToggle = fullText.length > 175;
    const isBookmarked = savedArticles.some(item => item.url === article.url && item.title === article.title);
    const author = getAuthorLabel(article);
    const imgSrc = article.image || fallbackImg;
    const isSpeaking = activeSpeechId === `card-${index}`;
    const hasVideo = Boolean(article.videoUrl);

    card.innerHTML = `
      <div class="card-img-wrap">
        <img
          src="${escapeHtml(imgSrc)}"
          data-full="${escapeHtml(imgSrc)}"
          onerror="this.onerror=null;this.src='${fallbackImg}';this.dataset.full='${fallbackImg}';"
          class="clickable-image"
          alt="${escapeHtml(article.title || 'News image')}"
          loading="lazy"
        >
        <div class="card-badges">
          ${hasVideo ? `<span class="meta-badge video-pill">▶ ${escapeHtml(article.videoLabel || 'VIDEO')}</span>` : ''}
          <span class="meta-badge">🕒 ${timeAgo(article.publish_date)}</span>
          <span class="meta-badge">📖 ${estimateReadTime(fullText)}</span>
        </div>
      </div>

      <div class="card-body-col">
        <div class="card-actions-bar">
          ${hasVideo ? `<button type="button" class="action-btn video-play-btn" onclick="openVideoPlayer(${index})">▶ Play Video</button>` : ''}
          <button type="button" class="action-btn ${isBookmarked ? 'bookmarked' : ''}" onclick="toggleBookmarkByIndex(${index})">
            ${isBookmarked ? '★ Saved' : '☆ Save'}
          </button>
          <button type="button" class="action-btn ${isSpeaking ? 'speaking' : ''}" id="speak-card-${index}" onclick="speakCard(${index}, this)">
            ${isSpeaking ? '⏹ Stop' : '🔊 Listen'}
          </button>
          <button type="button" class="action-btn" onclick="openReader(${index})">
            📖 Reader
          </button>
          <button type="button" class="action-btn" onclick="shareArticle(${index})">
            🔗 Share
          </button>
        </div>

        <h3>${escapeHtml(article.title || 'Untitled Story')}</h3>

        <p class="news-text" id="text-${index}">
          <span class="snippet-text">${escapeHtml(shortText)}</span>
          ${needsToggle ? `<span class="full-text" style="display:none;">${escapeHtml(fullText)}</span>` : ''}
        </p>

        ${needsToggle ? `<button type="button" class="read-more-btn" onclick="toggleReadMore(${index}, this)">Read More</button>` : ''}

        <div class="card-footer">
          <small title="${escapeHtml(author)}">By: ${escapeHtml(author)}</small>
          ${article.url ? `<a href="${escapeHtml(article.url)}" target="_blank" rel="noopener noreferrer" class="source-link">Source ↗</a>` : ''}
        </div>
      </div>
    `;

    display.appendChild(card);
  });

  saveAdsStorage();
}

// --- Secondary Live Backup & Pagination Feed ---
async function fetchSecondaryRSSFeed(query, country, pageIndex = 0) {
  const topics = ['', 'breaking', 'business', 'technology', 'sports', 'world'];
  const extraTerm = pageIndex > 0 ? ` ${topics[pageIndex % topics.length]}` : '';
  const q = `${query || (country === 'ke' ? 'Kenya' : 'World')}${extraTerm}`.trim();
  const gl = (country || 'US').toUpperCase();
  const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-${gl}&gl=${gl}&ceid=${gl}:en`;
  const proxyUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;

  const res = await fetch(proxyUrl);
  if (!res.ok) throw new Error('Backup RSS unavailable');
  const data = await res.json();
  if (!data.items || !data.items.length) throw new Error('No RSS items');

  return data.items.slice(0, PAGE_SIZE).map((item, idx) => normalizeArticle({
    title: item.title,
    text: stripHtmlTags(item.description || item.content || item.title),
    author: item.author || 'Google News Wire',
    publish_date: item.pubDate,
    image: item.enclosure?.link || item.thumbnail || fallbackImg,
    url: item.link
  }, idx));
}

// --- Main Fetch with Infinite Scroll Support ---
async function fetchNews(query = '', append = false) {
  if (isFetchingMore) return;

  if (!append) {
    stopSpeech();
    currentQuery = query.trim();
    currentOffset = 0;
    hasMoreNews = true;
    endOfFeedMsg.style.display = 'none';
    loadMoreBtn.style.display = 'inline-block';
    renderSkeletons(8);
  } else {
    if (!hasMoreNews) return;
    isFetchingMore = true;
    scrollLoader.style.display = 'flex';
    loadMoreBtn.style.display = 'none';
  }

  const trimmedQuery = currentQuery;
  const country = countrySelect.value;
  const countryLabel = countrySelect.options[countrySelect.selectedIndex].text;
  const cacheKey = `vortexCache_${country}_${trimmedQuery.toLowerCase()}`;

  if (!append) {
    if (videosOnlyMode && !trimmedQuery) {
      feedTitle.textContent = `▶ Video Wire — ${countryLabel}`;
    } else {
      feedTitle.textContent = trimmedQuery
        ? `"${trimmedQuery}" — ${countryLabel}`
        : `Top Headlines — ${countryLabel}`;
    }
  }

  if (!navigator.onLine && !append) {
    const cached = JSON.parse(localStorage.getItem(cacheKey) || localStorage.getItem('vortexLastFeed') || 'null');
    if (cached && cached.length) {
      currentArticles = normalizeArticlesList(cached);
      sourceBadge.textContent = 'Offline Cache';
      hasMoreNews = false;
      loadMoreBtn.style.display = 'none';
      renderArticles();
      return;
    }
  }

  let url = `https://api.worldnewsapi.com/search-news?language=en&number=${PAGE_SIZE}&offset=${currentOffset}`;
  if (trimmedQuery) url += `&text=${encodeURIComponent(trimmedQuery)}`;
  if (country) url += `&source-country=${country}`;
  if (!trimmedQuery && !country) url += '&text=world';

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { 'x-api-key': apiKey }
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const rawArticles = data.news || (data.top_news ? data.top_news.flatMap(tn => tn.news) : []);
    if (!rawArticles || !rawArticles.length) {
      throw new Error('No more primary results');
    }

    const normalized = rawArticles.map((art, idx) => normalizeArticle(art, currentOffset + idx));
    sourceBadge.textContent = 'WorldNews Live';

    if (append) {
      const existingTitles = new Set(currentArticles.map(a => a.title));
      const uniqueNew = normalized.filter(a => !existingTitles.has(a.title));
      currentArticles = [...currentArticles, ...uniqueNew];
      if (uniqueNew.length === 0) hasMoreNews = false;
    } else {
      currentArticles = normalized;
      localStorage.setItem(cacheKey, JSON.stringify(currentArticles));
      localStorage.setItem('vortexLastFeed', JSON.stringify(currentArticles));
      if (trimmedQuery) saveRecentSearch(trimmedQuery);
    }

    currentOffset += PAGE_SIZE;
    renderArticles();
  } catch (primaryErr) {
    try {
      const pageIdx = Math.floor(currentOffset / PAGE_SIZE);
      const backupArticles = await fetchSecondaryRSSFeed(trimmedQuery, country, pageIdx);
      const normalizedBackup = backupArticles.map((art, idx) => normalizeArticle(art, currentOffset + idx));
      sourceBadge.textContent = 'Live Wire Backup';

      if (append) {
        const existingTitles = new Set(currentArticles.map(a => a.title));
        const uniqueNew = normalizedBackup.filter(a => !existingTitles.has(a.title));
        currentArticles = [...currentArticles, ...uniqueNew];
        if (uniqueNew.length === 0) hasMoreNews = false;
      } else {
        currentArticles = normalizedBackup;
        localStorage.setItem(cacheKey, JSON.stringify(currentArticles));
        localStorage.setItem('vortexLastFeed', JSON.stringify(currentArticles));
        if (trimmedQuery) saveRecentSearch(trimmedQuery);
      }

      currentOffset += PAGE_SIZE;
      renderArticles();
    } catch (secondaryErr) {
      if (!append) {
        const cached = JSON.parse(localStorage.getItem(cacheKey) || localStorage.getItem('vortexLastFeed') || 'null');
        if (cached && cached.length) {
          currentArticles = normalizeArticlesList(cached);
          sourceBadge.textContent = 'Cached Feed';
        } else {
          currentArticles = normalizeArticlesList(demoFallbackArticles);
          sourceBadge.textContent = 'Starter Feed';
        }
        renderArticles();
      } else {
        hasMoreNews = false;
        showToast('No more stories available right now');
      }
    }
  } finally {
    isFetchingMore = false;
    scrollLoader.style.display = 'none';
    if (hasMoreNews) {
      loadMoreBtn.style.display = 'inline-block';
      endOfFeedMsg.style.display = 'none';
    } else {
      loadMoreBtn.style.display = 'none';
      endOfFeedMsg.style.display = 'block';
    }
  }
}

// --- Infinite Scroll Observer & Manual Button ---
const infiniteObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !isFetchingMore && hasMoreNews && currentArticles.length > 0) {
    fetchNews(currentQuery, true);
  }
}, { rootMargin: '250px' });

infiniteObserver.observe(document.getElementById('infiniteFooter'));

loadMoreBtn.addEventListener('click', () => {
  fetchNews(currentQuery, true);
});

// --- Owner Ad Manager Auth ---
function isOwnerAuthenticated() {
  return sessionStorage.getItem(OWNER_AUTH_KEY) === 'true';
}

function syncOwnerManagerView() {
  const authed = isOwnerAuthenticated();
  if (ownerLoginGate) ownerLoginGate.style.display = authed ? 'none' : 'block';
  if (ownerManagerWorkspace) ownerManagerWorkspace.style.display = authed ? 'block' : 'none';
  if (authed) {
    renderAdminAdsList();
    syncLiveAdPreview();
  }
}

ownerLoginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const u = ownerUsernameInput.value.trim();
  const p = ownerPasswordInput.value;

  if (u === OWNER_USER && p === OWNER_PASS) {
    sessionStorage.setItem(OWNER_AUTH_KEY, 'true');
    ownerLoginError.style.display = 'none';
    ownerLoginForm.reset();
    syncOwnerManagerView();
    showToast('Welcome back, Ezra! Ad Manager unlocked.');
  } else {
    ownerLoginError.style.display = 'block';
    ownerPasswordInput.value = '';
    ownerPasswordInput.focus();
  }
});

ownerLogoutBtn.addEventListener('click', () => {
  sessionStorage.removeItem(OWNER_AUTH_KEY);
  resetAdFormState();
  syncOwnerManagerView();
  showToast('Ad Manager locked');
});

// --- Ad Studio Modal & Dynamic Ad Manager ---
function openAdStudio(defaultTab = 'rateCardTab') {
  adStudioModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  switchAdTab(defaultTab);
}
window.openAdStudio = openAdStudio;

function closeAdStudio() {
  adStudioModal.classList.remove('open');
  if (ownerLoginError) ownerLoginError.style.display = 'none';
  if (!readerModal.classList.contains('open') && !drawer.classList.contains('open') && !videoModal.classList.contains('open') && imageModal.style.display !== 'flex') {
    document.body.style.overflow = '';
  }
}

function switchAdTab(tabId) {
  document.querySelectorAll('.ad-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  document.querySelectorAll('.ad-tab-panel').forEach(panel => {
    panel.style.display = panel.id === tabId ? 'block' : 'none';
  });
  if (tabId === 'manageAdsTab') {
    syncOwnerManagerView();
  }
}

document.querySelectorAll('.ad-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => switchAdTab(btn.dataset.tab));
});

openAdStudioBtn.addEventListener('click', () => openAdStudio('rateCardTab'));
closeAdStudioBtn.addEventListener('click', closeAdStudio);
adStudioModal.addEventListener('click', (e) => {
  if (e.target === adStudioModal) closeAdStudio();
});

window.selectPackageForBooking = function(packageName) {
  switchAdTab('rateCardTab');
  document.getElementById('leadPackage').value = packageName;
  document.getElementById('leadBizName').focus();
  showToast(`Selected: ${packageName}`);
};

function buildLeadSummaryText() {
  const biz = document.getElementById('leadBizName').value.trim();
  const pkg = document.getElementById('leadPackage').value.trim();
  const offer = document.getElementById('leadOffer').value.trim();
  const link = document.getElementById('leadLink').value.trim();
  return `Hello Ezra! I want to advertise on VORTEXWIRE:\n• Business: ${biz}\n• Package: ${pkg}\n• Ad Offer: ${offer}\n• Contact/Link: ${link}`;
}

document.getElementById('clientLeadForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const waUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(buildLeadSummaryText())}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');
});

document.getElementById('sendEmailLeadBtn').addEventListener('click', () => {
  const bizInput = document.getElementById('leadBizName');
  const offerInput = document.getElementById('leadOffer');
  const linkInput = document.getElementById('leadLink');

  if (!bizInput.value.trim() || !offerInput.value.trim() || !linkInput.value.trim()) {
    showToast('Please fill in your business name, offer, and contact link first');
    bizInput.focus();
    return;
  }

  const subject = `VORTEXWIRE Ad Booking — ${bizInput.value.trim()}`;
  const mailtoUrl = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildLeadSummaryText())}`;
  window.location.href = mailtoUrl;
});

// Live Ad Form & Preview
const createAdForm = document.getElementById('createAdForm');
const editingAdIdInput = document.getElementById('editingAdId');
const adFormModeTitle = document.getElementById('adFormModeTitle');
const publishAdSubmitBtn = document.getElementById('publishAdSubmitBtn');
const cancelEditAdBtn = document.getElementById('cancelEditAdBtn');

function syncLiveAdPreview() {
  const sponsor = document.getElementById('newAdSponsor').value.trim() || 'Sponsor';
  const headline = document.getElementById('newAdHeadline').value.trim() || 'Your Ad Headline';
  const desc = document.getElementById('newAdDesc').value.trim() || 'Your promotional offer message appears here.';
  document.getElementById('previewHeadline').textContent = `${headline} (${sponsor})`;
  document.getElementById('previewDesc').textContent = desc;
}

['newAdSponsor', 'newAdHeadline', 'newAdDesc'].forEach(id => {
  document.getElementById(id).addEventListener('input', syncLiveAdPreview);
});

function resetAdFormState() {
  createAdForm.reset();
  editingAdIdInput.value = '';
  document.getElementById('newAdCtaText').value = 'Check Offer ↗';
  document.getElementById('newAdRateLabel').value = 'Active Campaign';
  adFormModeTitle.textContent = 'Publish a New Live Ad';
  publishAdSubmitBtn.textContent = '+ Publish Live Ad';
  cancelEditAdBtn.style.display = 'none';
  syncLiveAdPreview();
}

cancelEditAdBtn.addEventListener('click', resetAdFormState);

createAdForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!isOwnerAuthenticated()) return;

  const editId = editingAdIdInput.value;
  const payload = {
    slot: document.getElementById('newAdSlot').value,
    sponsor: document.getElementById('newAdSponsor').value.trim(),
    headline: document.getElementById('newAdHeadline').value.trim(),
    desc: document.getElementById('newAdDesc').value.trim(),
    image: document.getElementById('newAdImage').value.trim(),
    ctaText: document.getElementById('newAdCtaText').value.trim(),
    url: document.getElementById('newAdUrl').value.trim(),
    rateLabel: document.getElementById('newAdRateLabel').value.trim() || 'Active Campaign'
  };

  if (editId) {
    const idx = customAds.findIndex(a => a.id === editId);
    if (idx > -1) {
      customAds[idx] = { ...customAds[idx], ...payload };
      showToast('Ad updated live!');
    }
  } else {
    customAds.unshift({
      id: `ad-${Date.now()}`,
      ...payload,
      active: true,
      views: 0,
      clicks: 0
    });
    showToast('Live ad published!');
  }

  saveAdsStorage();
  renderTopBannerAd(false);
  renderArticles();
  renderAdminAdsList();
  resetAdFormState();
});

window.editCustomAd = function(adId) {
  if (!isOwnerAuthenticated()) return;
  const ad = customAds.find(a => a.id === adId);
  if (!ad) return;
  editingAdIdInput.value = ad.id;
  document.getElementById('newAdSlot').value = ad.slot;
  document.getElementById('newAdSponsor').value = ad.sponsor;
  document.getElementById('newAdHeadline').value = ad.headline;
  document.getElementById('newAdDesc').value = ad.desc;
  document.getElementById('newAdImage').value = ad.image || '';
  document.getElementById('newAdCtaText').value = ad.ctaText || 'Check Offer ↗';
  document.getElementById('newAdUrl').value = ad.url || '';
  document.getElementById('newAdRateLabel').value = ad.rateLabel || 'Active Campaign';

  adFormModeTitle.textContent = `Editing Ad: ${ad.sponsor}`;
  publishAdSubmitBtn.textContent = '💾 Save Ad Changes';
  cancelEditAdBtn.style.display = 'inline-block';
  syncLiveAdPreview();
  document.getElementById('newAdSponsor').focus();
};

window.toggleAdActive = function(adId) {
  if (!isOwnerAuthenticated()) return;
  const ad = customAds.find(a => a.id === adId);
  if (!ad) return;
  ad.active = ad.active === false ? true : false;
  saveAdsStorage();
  renderTopBannerAd(false);
  renderArticles();
  renderAdminAdsList();
  showToast(ad.active ? 'Ad resumed' : 'Ad paused');
};

window.deleteCustomAd = function(adId) {
  if (!isOwnerAuthenticated()) return;
  customAds = customAds.filter(a => a.id !== adId);
  if (editingAdIdInput.value === adId) resetAdFormState();
  saveAdsStorage();
  renderTopBannerAd(false);
  renderArticles();
  renderAdminAdsList();
  showToast('Ad removed');
};

document.getElementById('exportAdsBtn').addEventListener('click', async () => {
  if (!isOwnerAuthenticated()) return;
  try {
    await navigator.clipboard.writeText(JSON.stringify(customAds, null, 2));
    showToast('Ad campaigns & stats copied as JSON!');
  } catch (_) {
    showToast('Could not copy automatically');
  }
});

document.getElementById('resetDefaultAdsBtn').addEventListener('click', () => {
  if (!isOwnerAuthenticated()) return;
  customAds = JSON.parse(JSON.stringify(defaultAds));
  bannerCycleIndex = 0;
  saveAdsStorage();
  renderTopBannerAd(false);
  renderArticles();
  renderAdminAdsList();
  resetAdFormState();
  showToast('Starter ads restored');
});

function renderAdminAdsList() {
  const container = document.getElementById('activeAdsList');
  const totalEstEl = document.getElementById('estimatedAdValue');
  if (!container) return;

  const totalWeeklyKes = customAds.reduce((sum, ad) => {
    if (ad.active === false) return sum;
    const match = (ad.rateLabel || '').replace(/,/g, '').match(/(\d+)/);
    return sum + (match ? Number(match[1]) : 0);
  }, 0);

  if (totalEstEl) {
    totalEstEl.textContent = `KES ${totalWeeklyKes.toLocaleString()}/wk`;
  }

  if (!customAds.length) {
    container.innerHTML = '<p style="color:#ccc;">No campaigns yet. Publish one above!</p>';
    return;
  }

  container.innerHTML = customAds.map(ad => {
    const isActive = ad.active !== false;
    return `
      <div class="ad-stat-row ${isActive ? '' : 'paused'}">
        <div>
          <strong style="color:var(--accent-primary); font-family:'Black Ops One',cursive;">
            [${ad.slot.toUpperCase()}] ${escapeHtml(ad.sponsor)} ${isActive ? '' : '(PAUSED)'}
          </strong>
          <div style="font-size:0.9rem; color:#fff; margin-top:3px;">${escapeHtml(ad.headline)}</div>
          <small style="color:#cbd5e1;">${escapeHtml(ad.rateLabel || '')}</small>
        </div>
        <div class="ad-metrics">
          <span>👁 ${ad.views || 0}</span>
          <span>🖱 ${ad.clicks || 0}</span>
          <button type="button" class="reader-tool-btn" onclick="editCustomAd('${escapeHtml(ad.id)}')">Edit</button>
          <button type="button" class="reader-tool-btn" onclick="toggleAdActive('${escapeHtml(ad.id)}')">${isActive ? 'Pause' : 'Resume'}</button>
          <button type="button" class="remove-saved" onclick="deleteCustomAd('${escapeHtml(ad.id)}')">Delete</button>
        </div>
      </div>
    `;
  }).join('');
}

// --- Read More Toggle ---
window.toggleReadMore = function(index, btn) {
  const container = document.getElementById(`text-${index}`);
  if (!container) return;
  const snippet = container.querySelector('.snippet-text');
  const full = container.querySelector('.full-text');
  if (!full) return;

  const expanding = full.style.display === 'none';
  full.style.display = expanding ? 'inline' : 'none';
  snippet.style.display = expanding ? 'none' : 'inline';
  btn.textContent = expanding ? 'Show Less' : 'Read More';
};

// --- Text-to-Speech ---
function stopSpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  document.querySelectorAll('.action-btn.speaking').forEach(btn => {
    btn.classList.remove('speaking');
    if (btn.id && btn.id.startsWith('speak-card-')) {
      btn.innerHTML = '🔊 Listen';
    }
  });
  if (readerSpeakBtn) {
    readerSpeakBtn.classList.remove('active');
    readerSpeakBtn.textContent = '🔊 Listen';
  }
  activeSpeechId = null;
}

window.speakCard = function(index, btnEl) {
  const sorted = getDisplayedArticles();
  const article = sorted[index];
  if (!article) return;
  const text = `${article.title}. ${article.text || article.summary || ''}`;
  toggleSpeechText(text, `card-${index}`, btnEl);
};

function toggleSpeechText(plainText, speechId, btnEl) {
  if (!('speechSynthesis' in window)) {
    showToast('Text-to-speech is not supported in this browser.');
    return;
  }

  if (activeSpeechId === speechId) {
    stopSpeech();
    return;
  }

  stopSpeech();
  const utterance = new SpeechSynthesisUtterance(plainText);
  utterance.rate = 1.05;

  activeSpeechId = speechId;
  if (btnEl) {
    btnEl.classList.add('speaking');
    if (btnEl.id && btnEl.id.startsWith('speak-card-')) {
      btnEl.innerHTML = '⏹ Stop';
    } else {
      btnEl.classList.add('active');
      btnEl.textContent = '⏹ Stop';
    }
  }

  utterance.onend = () => stopSpeech();
  utterance.onerror = () => stopSpeech();
  window.speechSynthesis.speak(utterance);
}

// --- Reader Mode Modal & Scroll Progress ---
function updateReaderProgress() {
  if (!readerBody) return;
  const scrollable = readerBody.scrollHeight - readerBody.clientHeight;
  const pct = scrollable <= 0 ? 100 : Math.min(100, Math.round((readerBody.scrollTop / scrollable) * 100));
  readerProgressFill.style.width = `${pct}%`;
  readerPercent.textContent = `${pct}% read`;
}

readerBody.addEventListener('scroll', updateReaderProgress, { passive: true });

window.openReader = function(index) {
  const sorted = getDisplayedArticles();
  const article = sorted[index];
  if (!article) return;

  activeReaderArticle = article;
  const fullText = article.text || article.summary || 'No detailed summary available.';
  const imgSrc = article.image || fallbackImg;
  const isSaved = savedArticles.some(item => item.url === article.url && item.title === article.title);

  readerImg.src = imgSrc;
  readerImg.onerror = () => { readerImg.src = fallbackImg; };
  readerMeta.textContent = `${getAuthorLabel(article)} • ${timeAgo(article.publish_date)} • ${estimateReadTime(fullText)}`;
  readerTitle.textContent = article.title || 'Untitled Story';
  readerText.textContent = fullText;
  readerText.style.fontSize = `${readerFontSizeRem}rem`;
  readerSourceLink.href = article.url || '#';
  readerSourceLink.style.display = article.url ? 'inline-block' : 'none';

  readerSaveBtn.textContent = isSaved ? '★ Saved' : '☆ Save';
  readerSaveBtn.classList.toggle('active', isSaved);

  readerBody.scrollTop = 0;
  readerModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(updateReaderProgress);
};

function closeReader() {
  stopSpeech();
  readerModal.classList.remove('open');
  if (!videoModal.classList.contains('open') && !drawer.classList.contains('open') && !adStudioModal.classList.contains('open') && imageModal.style.display !== 'flex') {
    document.body.style.overflow = '';
  }
  activeReaderArticle = null;
}

closeReaderBtn.addEventListener('click', closeReader);
readerModal.addEventListener('click', (e) => {
  if (e.target === readerModal) closeReader();
});

fontSmallerBtn.addEventListener('click', () => {
  readerFontSizeRem = Math.max(1.25, +(readerFontSizeRem - 0.15).toFixed(2));
  readerText.style.fontSize = `${readerFontSizeRem}rem`;
  updateReaderProgress();
});

fontLargerBtn.addEventListener('click', () => {
  readerFontSizeRem = Math.min(2.4, +(readerFontSizeRem + 0.15).toFixed(2));
  readerText.style.fontSize = `${readerFontSizeRem}rem`;
  updateReaderProgress();
});

readerSpeakBtn.addEventListener('click', () => {
  if (!activeReaderArticle) return;
  const text = `${activeReaderArticle.title}. ${activeReaderArticle.text || activeReaderArticle.summary || ''}`;
  toggleSpeechText(text, 'reader-modal', readerSpeakBtn);
});

readerSaveBtn.addEventListener('click', () => {
  if (!activeReaderArticle) return;
  toggleBookmarkObject(activeReaderArticle);
  const nowSaved = savedArticles.some(item => item.url === activeReaderArticle.url && item.title === activeReaderArticle.title);
  readerSaveBtn.textContent = nowSaved ? '★ Saved' : '☆ Save';
  readerSaveBtn.classList.toggle('active', nowSaved);
  renderArticles();
});

readerShareBtn.addEventListener('click', () => {
  if (!activeReaderArticle) return;
  shareArticleObject(activeReaderArticle);
});

// --- Share Feature ---
async function shareArticleObject(article) {
  if (navigator.share && article.url) {
    try {
      await navigator.share({
        title: article.title,
        text: article.summary || article.title,
        url: article.url
      });
      return;
    } catch (_) {}
  }

  if (article.url && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(`${article.title} — ${article.url}`);
      showToast('Link copied to clipboard!');
      return;
    } catch (_) {}
  }
  showToast('Unable to copy link automatically');
}

window.shareArticle = function(index) {
  const sorted = getDisplayedArticles();
  const article = sorted[index];
  if (article) shareArticleObject(article);
};

// --- Bookmarks ---
function saveBookmarksStorage() {
  localStorage.setItem('vortexSavedNews', JSON.stringify(savedArticles));
}

function updateBookmarksUI() {
  document.getElementById('savedCount').textContent = savedArticles.length;
  const list = document.getElementById('bookmarksList');

  if (savedArticles.length === 0) {
    list.innerHTML = '<p style="color:#ccc; font-size:0.9rem;">No saved articles yet. Hit ☆ Save on any story!</p>';
    return;
  }

  list.innerHTML = savedArticles.map((item, idx) => `
    <div class="saved-item">
      <h4>${escapeHtml(item.title)}</h4>
      <div class="saved-item-actions">
        ${item.url ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="source-link">Open Story ↗</a>` : '<span></span>'}
        <button type="button" class="remove-saved" onclick="removeSaved(${idx})">Remove</button>
      </div>
    </div>
  `).join('');
}

function toggleBookmarkObject(article) {
  const existingIndex = savedArticles.findIndex(item => item.url === article.url && item.title === article.title);
  if (existingIndex > -1) {
    savedArticles.splice(existingIndex, 1);
    showToast('Removed from Saved');
  } else {
    savedArticles.unshift({
      title: article.title || 'Untitled Story',
      url: article.url || ''
    });
    showToast('Saved to bookmarks!');
  }
  saveBookmarksStorage();
  updateBookmarksUI();
}

window.toggleBookmarkByIndex = function(index) {
  const sorted = getDisplayedArticles();
  const article = sorted[index];
  if (!article) return;
  toggleBookmarkObject(article);
  renderArticles();
};

window.removeSaved = function(idx) {
  savedArticles.splice(idx, 1);
  saveBookmarksStorage();
  updateBookmarksUI();
  renderArticles();
};

document.getElementById('clearAllSavedBtn').addEventListener('click', () => {
  if (!savedArticles.length) return;
  savedArticles = [];
  saveBookmarksStorage();
  updateBookmarksUI();
  renderArticles();
  showToast('Cleared all saved articles');
});

// Drawer Open/Close
const drawer = document.getElementById('bookmarksDrawer');
const backdrop = document.getElementById('drawerBackdrop');

document.getElementById('openBookmarksBtn').addEventListener('click', () => {
  drawer.classList.add('open');
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
});

function closeDrawer() {
  drawer.classList.remove('open');
  backdrop.classList.remove('open');
  if (!videoModal.classList.contains('open') && !readerModal.classList.contains('open') && !adStudioModal.classList.contains('open') && imageModal.style.display !== 'flex') {
    document.body.style.overflow = '';
  }
}

document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
backdrop.addEventListener('click', closeDrawer);

// --- Recent Searches ---
function saveRecentSearch(term) {
  const clean = term.trim();
  if (!clean) return;
  recentSearches = [clean, ...recentSearches.filter(t => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
  localStorage.setItem('vortexRecentSearches', JSON.stringify(recentSearches));
  renderRecentSearches();
}

function renderRecentSearches() {
  if (!recentSearches.length) {
    recentSearchesWrap.style.display = 'none';
    return;
  }
  recentSearchesWrap.style.display = 'flex';
  recentSearchesList.innerHTML = recentSearches
    .map(term => `<button type="button" class="recent-chip" onclick="applyRecentSearch(\`${escapeHtml(term)}\`)">${escapeHtml(term)}</button>`)
    .join('');
}

document.getElementById('clearHistoryBtn').addEventListener('click', () => {
  recentSearches = [];
  localStorage.removeItem('vortexRecentSearches');
  renderRecentSearches();
});

window.applyRecentSearch = function(term) {
  videosOnlyMode = false;
  searchInput.value = term;
  toggleClearButton();
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  fetchNews(term, false);
};

// --- Controls, View Mode & Sorting ---
function toggleClearButton() {
  clearSearchBtn.classList.toggle('visible', searchInput.value.trim().length > 0);
}

searchInput.addEventListener('input', toggleClearButton);

clearSearchBtn.addEventListener('click', () => {
  searchInput.value = '';
  toggleClearButton();
  searchInput.focus();
  fetchNews('', false);
});

document.getElementById('categoryBar').addEventListener('click', (e) => {
  const pill = e.target.closest('.cat-pill');
  if (!pill) return;
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');

  const isVideoPill = pill.dataset.videosOnly === 'true';
  videosOnlyMode = isVideoPill;
  searchInput.value = '';
  toggleClearButton();

  if (isVideoPill) {
    const countryLabel = countrySelect.options[countrySelect.selectedIndex].text;
    feedTitle.textContent = `▶ Video Wire — ${countryLabel}`;
    if (currentArticles.length > 0) {
      renderArticles();
    } else {
      fetchNews('', false);
    }
  } else {
    const query = pill.getAttribute('data-query') || '';
    fetchNews(query, false);
  }
});

countrySelect.addEventListener('change', () => {
  const activePill = document.querySelector('.cat-pill.active');
  const query = searchInput.value.trim() || (activePill ? activePill.getAttribute('data-query') : '');
  fetchNews(query, false);
});

sortSelect.addEventListener('change', () => {
  renderArticles();
});

gridViewBtn.addEventListener('click', () => {
  display.classList.remove('list-mode');
  gridViewBtn.classList.add('active');
  listViewBtn.classList.remove('active');
});

listViewBtn.addEventListener('click', () => {
  display.classList.add('list-mode');
  listViewBtn.classList.add('active');
  gridViewBtn.classList.remove('active');
});

refreshBtn.addEventListener('click', () => {
  const activePill = document.querySelector('.cat-pill.active');
  const query = searchInput.value.trim() || (activePill ? activePill.getAttribute('data-query') : '');
  fetchNews(query, false);
});

window.resetHome = function() {
  videosOnlyMode = false;
  searchInput.value = '';
  toggleClearButton();
  countrySelect.value = 'ke';
  sortSelect.value = 'newest';
  document.querySelectorAll('.cat-pill').forEach((p, idx) => p.classList.toggle('active', idx === 0));
  fetchNews('', false);
};

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  videosOnlyMode = false;
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  fetchNews(searchInput.value, false);
});

// --- Image Modal, Keyboard Shortcuts & Back to Top ---
const imageModal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const closeImageModalBtn = document.getElementById('closeModal');
const backToTopBtn = document.getElementById('backToTop');

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('clickable-image')) {
    modalImg.src = e.target.getAttribute('data-full') || e.target.src;
    imageModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
});

function closeImageModal() {
  imageModal.style.display = 'none';
  if (!videoModal.classList.contains('open') && !readerModal.classList.contains('open') && !drawer.classList.contains('open') && !adStudioModal.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

closeImageModalBtn.addEventListener('click', closeImageModal);
imageModal.addEventListener('click', (e) => {
  if (e.target === imageModal) closeImageModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== searchInput && !readerModal.classList.contains('open') && !adStudioModal.classList.contains('open') && !videoModal.classList.contains('open')) {
    e.preventDefault();
    searchInput.focus();
  } else if (e.key === 'Escape') {
    closeImageModal();
    closeVideoPlayer();
    closeReader();
    closeDrawer();
    closeAdStudio();
  }
});

window.addEventListener('scroll', () => {
  backToTopBtn.style.display = window.scrollY > 350 ? 'block' : 'none';
}, { passive: true });

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateNetworkIndicator();
  syncHeaderOffset();
  renderTopBannerAd(true);
  updateBookmarksUI();
  renderRecentSearches();
  fetchNews('', false);
});
