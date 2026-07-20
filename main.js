/*const url = 'https://api.worldnewsapi.com/search-news?text=earth+quake&language=en&earliest-publish-date=2024-04-01';
const apiKey = '9feb3d51e2c746dcbe6acb1acaff00b0';

fetch(url, {
    method: 'GET',
    headers: {
        'x-api-key': apiKey
    }
})
.then(response => {
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
})
.then(data => console.log(data))
.catch(error => console.error('There was a problem with the fetch operation:', error.message));
*/
const body=document.querySelector('.button')
const display=document.querySelector('.display')
const text=document.querySelector('.text')
const query=text.value

async function fname() {
  // Tab to edit
  const url = `https://api.worldnewsapi.com/search-news?text=${text.value}&language=en`;
const apiKey = '9feb3d51e2c746dcbe6acb1acaff00b0';

// 1. Define the helper object
const cookie = {
    setItem: (name, value, days = 1) => {
        const expires = new Date(Date.now() + days * 86400000).toUTCString();
        document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Strict; Secure`;
    }
};



localStorage.setItem('query',query)
cookie.setItem('apiKey',apiKey)

fetch(url, {
    method: 'GET',
    headers: {
        'x-api-key': apiKey
    }
})
.then(response => {
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.message}`);
    }
    return response.json();
})
.then(
    (data)=>{
        const d=data.news
        d.map(
            (da)=>{
                console.log(da)
                // 1. Create a container div for each news item
            const newsCard = document.createElement('div');
            newsCard.className = 'news-card'; // Useful for adding CSS styling later

            // 2. Build the inner layout using the API data fields
            newsCard.innerHTML = `
            <img src="${da.image || ''}" data-full="${da.image || ''}" class="clickable-image" alt="News Image" style="max-width: 100%; height: auto; cursor: pointer;">

             
             
                <p>${da.text || ''}</p>
                <small>By: ${da.authors || da.author || 'Unknown'}</small>
            `;

            // 3. Append the card directly into your '.display' element
            display.appendChild(newsCard);
            }
        )
        
       /* console.log(d[0].text)*/
        

    }
    )
.catch(error => console.log('There was a problem with the fetch operation:', error));

}

body.addEventListener('click',(e)=>{
    e.preventDefault()
    console.log(text.value)
    fname()
})



// Get modal elements
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const closeModal = document.getElementById('closeModal');

// Listen for clicks on any news images
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('clickable-image')) {
        modalImg.src = e.target.getAttribute('data-full');
        modal.style.display = 'flex';
    }
});

// Close modal when clicking the 'X'
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal when clicking anywhere outside the image
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});
