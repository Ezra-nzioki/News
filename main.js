const apiKey = '9feb3d51e2c746dcbe6acb1acaff00b0';
const display = document.querySelector('.display');
const textInput = document.querySelector('.text');
const form = document.querySelector('.form');

/**
 * Fetch and display news based on search text.
 * If query is empty, fetches the latest news from Kenya.
 */
async function fetchNews(query = '') {
  display.innerHTML = '<p style="color: white; text-align: center; grid-column: 1/-1;">Loading news...</p>';

  // Use search-news with source-country=ke for reliable Kenya news on startup
  const url = query.trim()
    ? `https://api.worldnewsapi.com/search-news?text=${encodeURIComponent(query)}&language=en`
    : `https://api.worldnewsapi.com/search-news?source-country=ke&language=en`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'x-api-key': apiKey
      }
    });

    if (!response.ok) {
      if (response.status === 402 || response.status === 429) {
        throw new Error('API daily quota limit reached (50 requests/day).');
      }
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    
    // Safely extract articles array
    const articles = data.news || (data.top_news ? data.top_news.flatMap(tn => tn.news) : []);

    display.innerHTML = ''; // Clear loading state

    if (!articles || articles.length === 0) {
      display.innerHTML = '<p style="color: white; text-align: center; grid-column: 1/-1;">No news articles found right now.</p>';
      return;
    }

    articles.forEach((article, index) => {
      const newsCard = document.createElement('div');
      newsCard.className = 'news-card';
      
      const fullText = article.text || article.summary || 'No detailed content available.';
      const shortText = fullText.length > 200 ? fullText.substring(0, 200) + '...' : fullText;
      const needsToggle = fullText.length > 200;

      newsCard.innerHTML = `
        ${article.image ? `<img src="${article.image}" data-full="${article.image}" class="clickable-image" alt="News Image">` : ''}
        <h3>${article.title || 'Untitled'}</h3>
        
        <p class="news-text" id="text-${index}">
          <span class="snippet-text">${shortText}</span>
          ${needsToggle ? `<span class="full-text" style="display:none;">${fullText}</span>` : ''}
        </p>

        ${needsToggle ? `<button class="read-more-btn" onclick="toggleReadMore(${index})">Read More</button>` : ''}
        
        <div class="card-footer">
          <small>By: ${article.authors ? (Array.isArray(article.authors) ? article.authors.join(', ') : article.authors) : (article.author || 'Unknown')}</small>
          ${article.url ? `<a href="${article.url}" target="_blank" rel="noopener noreferrer" class="source-link">Read Full Article ↗</a>` : ''}
        </div>
      `;
      display.appendChild(newsCard);
    });

  } catch (error) {
    console.error('Error fetching news:', error);
    display.innerHTML = `<p style="color: white; text-align: center; grid-column: 1/-1;">Failed to load news: ${error.message}</p>`;
  }
}

// Toggle logic for expanding text snippet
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

// 1. Load Kenya news on initial page load
document.addEventListener('DOMContentLoaded', () => {
  fetchNews();
});

// 2. Handle search form submission
form.addEventListener('submit', (e) => {
  e.preventDefault();
  fetchNews(textInput.value);
});

// 3. Image Modal Functionality
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const closeModal = document.getElementById('closeModal');

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('clickable-image')) {
    modalImg.src = e.target.getAttribute('data-full');
    modal.style.display = 'flex';
  }
});

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
