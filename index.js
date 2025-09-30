const categories = ['business', 'entertainment', 'health', 'science', 'sports', 'technology'];
let currentCategory = 'business';
let currentPage = 1;
let pageSize = 12;
let isLoadng = false;
let apiKey = '8cc756c1e70b436f915a70591242da16';
let searchQuiery ='';

const navDrawer = document.getElementById('nav-drawer');
const navBar = document.getElementById('nav-bar');
const drawerBar = document.getElementById('drawer-bar');
const toggleButton = document.getElementById('toggle-mode');
const errorDiv = document.getElementById('error');
const newsContainer = document.getElementById('news-container');
const menubutton = document.getElementById('menu-btn');
const closeDrawerBtn = document.getElementById('close-drawer-btn');
const searchBox = document.getElementById('search-input');

function createCategoryElements(parent){
    categories.forEach(category =>{
        const navItem = document.createElement('div');
        navItem.classList.add('nav-item');
        navItem.textContent =category.charAt(0).toUpperCase() + category.slice(1);
        navItem.addEventListener('click', () => {
            currentCategory = category;
            currentPage = 1;
            newsContainer.innerHTML = '';
            fetchNews();
        })
        parent.appendChild(navItem);
    })
}

async function fetchNews(){
    if(isLoadng) return;
    isLoadng = true;
    errorDiv.classList.add('hidden')
    try {
        let queryParam = searchQuiery.length > 0 ? `&q=${searchQuiery}` :`&category=${currentCategory}`;
        const response = await fetch(`https://newsapi.org/v2/top-headlines?country=us&page=${currentPage}&pageSize=${pageSize}${queryParam}&apiKey=${apiKey}`);
        const data = await response.json();
        // console.log(data);
        
        displayNews(data.articles);
        currentPage++;
    } catch (error) {
        errorDiv.classList.remove('hidden');
    } finally{
        isLoadng = false;
    }
}

function displayNews(articles){
    articles.forEach(article =>{
        const newsItem = document.createElement('div');
        newsItem.classList.add('news-item');
        newsItem.innerHTML =`
        <img src="${article.urlToImage || 'default.webp'}" alt="News Image" />
        <div class="content"> 
            <h2>${article.title}</h2>
            <p>${article.description || 'No news descriptin found'}</p>
            <a href="${article.url}" target="_blank">Read more </a>
        </div>
        `
        newsContainer.appendChild(newsItem);
    })
}

let debounceTimer;
 function debounce(fun, delay){
    return (...args) =>{
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(()=>{
            fun(...args)
        }, delay)
    }
 }

searchBox.addEventListener('input',debounce((e)=>{
    searchData(e.target.value);
},1000))

function searchData(value){
    searchQuiery = value;
    currentPage = 1;
    newsContainer.innerHTML = '';
    fetchNews();
}
window.addEventListener('scroll', ()=>{
    if(window.innerHeight + window.scrollY >= document.body.offsetHeight -500){
        fetchNews();
    }
})

menubutton.addEventListener('click', ()=>{
    navDrawer.classList.toggle('open');
})

closeDrawerBtn.addEventListener('click', ()=>{
    navDrawer.classList.toggle('open');
})

toggleButton.addEventListener('click' ,() =>{
    document.body.classList.toggle('dark-mode');
    toggleButton.textContent = document.body.classList.contains('dark-mode') ? '🌙' :'🌞';
})

createCategoryElements(navBar);
createCategoryElements(drawerBar);
fetchNews();
