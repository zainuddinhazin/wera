// News and Articles JavaScript

// Article data
const articles = {
    1: {
        title: "Malaysia's Historic Victory: Breaking Down the Championship Win",
        content: `
            <div class="prose prose-invert max-w-none">
                <img src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" alt="Championship Victory" class="w-full h-64 object-cover rounded-lg mb-6">
                <div class="flex items-center space-x-4 mb-6 text-gray-400">
                    <span>By Ahmad Rahman</span>
                    <span>•</span>
                    <span>January 15, 2025</span>
                    <span>•</span>
                    <span>5 min read</span>
                </div>
                <p class="text-lg text-gray-300 leading-relaxed mb-6">
                    In a stunning display of skill, determination, and teamwork, Malaysia has clinched the championship title in a historic victory that will be remembered for generations. The final match, played under intense pressure at the National Stadium, saw our national team overcome formidable opponents with a score of 3-1.
                </p>
                <h3 class="text-xl font-bold text-white mb-4">The Road to Victory</h3>
                <p class="text-gray-300 leading-relaxed mb-6">
                    The journey to this championship was not an easy one. Throughout the tournament, the team faced numerous challenges, from injuries to key players to facing teams with international experience. However, under the strategic guidance of Coach Tan Sri Ahmad, the team showed remarkable resilience and adaptability.
                </p>
                <blockquote class="border-l-4 border-accent pl-4 my-6 italic text-gray-300">
                    "This victory belongs to every Malaysian who believed in us. We played not just for ourselves, but for the entire nation," said Team Captain Mohd Razif in the post-match interview.
                </blockquote>
                <h3 class="text-xl font-bold text-white mb-4">Key Moments That Defined the Match</h3>
                <ul class="list-disc list-inside text-gray-300 mb-6 space-y-2">
                    <li>First half goal by striker Ahmad Faiz in the 23rd minute</li>
                    <li>Critical save by goalkeeper Farizal in the 67th minute</li>
                    <li>Sealing goal by young talent Amirul in the 89th minute</li>
                </ul>
                <h3 class="text-xl font-bold text-white mb-4">Looking Ahead</h3>
                <p class="text-gray-300 leading-relaxed mb-6">
                    This victory sets the stage for Malaysia's participation in the upcoming SEA Games 2025. The team's confidence is at an all-time high, and this championship win serves as perfect preparation for the regional competition.
                </p>
                <div class="flex items-center space-x-4 mb-6">
                    <button class="btn-primary">Share Article</button>
                    <button class="btn-secondary">Save for Later</button>
                </div>
            </div>
        `,
        related: [2, 3, 4]
    },
    2: {
        title: "The Rise of Malaysian Youth Sports: A New Generation",
        content: `
            <div class="prose prose-invert max-w-none">
                <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" alt="Youth Sports" class="w-full h-64 object-cover rounded-lg mb-6">
                <div class="flex items-center space-x-4 mb-6 text-gray-400">
                    <span>By Sarah Lim</span>
                    <span>•</span>
                    <span>January 14, 2025</span>
                    <span>•</span>
                    <span>8 min read</span>
                </div>
                <p class="text-lg text-gray-300 leading-relaxed mb-6">
                    Malaysian sports is experiencing a renaissance, driven by a new generation of talented young athletes who are making their mark on both national and international stages. This transformation is not accidental – it's the result of years of strategic planning, investment in grassroots programs, and a renewed focus on youth development.
                </p>
                <h3 class="text-xl font-bold text-white mb-4">Grassroots Development Programs</h3>
                <p class="text-gray-300 leading-relaxed mb-6">
                    The Ministry of Youth and Sports, in collaboration with various sports associations, has implemented comprehensive grassroots programs across the country. These initiatives aim to identify and nurture talent from as young as six years old, providing them with proper coaching, facilities, and competitive opportunities.
                </p>
                <h3 class="text-xl font-bold text-white mb-4">Success Stories</h3>
                <p class="text-gray-300 leading-relaxed mb-6">
                    The results are already showing. Young athletes like 17-year-old badminton prodigy Ainaa and 16-year-old swimming sensation Daniel have already started winning international medals, bringing pride to the nation and inspiring their peers.
                </p>
                <div class="flex items-center space-x-4 mb-6">
                    <button class="btn-primary">Share Article</button>
                    <button class="btn-secondary">Save for Later</button>
                </div>
            </div>
        `,
        related: [1, 3, 5]
    },
    3: {
        title: "SEA Games 2025: Malaysia's Preparation Strategy",
        content: `
            <div class="prose prose-invert max-w-none">
                <img src="https://images.unsplash.com/photo-1536922246289-88c42f957773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" alt="SEA Games Preparation" class="w-full h-64 object-cover rounded-lg mb-6">
                <div class="flex items-center space-x-4 mb-6 text-gray-400">
                    <span>By Michael Chen</span>
                    <span>•</span>
                    <span>January 13, 2025</span>
                    <span>•</span>
                    <span>6 min read</span>
                </div>
                <p class="text-lg text-gray-300 leading-relaxed mb-6">
                    With SEA Games 2025 just around the corner, Malaysia has unveiled its most comprehensive preparation strategy ever. This multi-faceted approach combines cutting-edge sports science, world-class training facilities, and international exposure to ensure our athletes are ready to compete at the highest level.
                </p>
                <h3 class="text-xl font-bold text-white mb-4">Training Camps and Facilities</h3>
                <p class="text-gray-300 leading-relaxed mb-6">
                    National athletes are undergoing intensive training at state-of-the-art facilities across the country. The National Sports Complex in Bukit Jalil has been upgraded with the latest equipment, and new specialized centers have been established for sports like archery, shooting, and gymnastics.
                </p>
                <div class="flex items-center space-x-4 mb-6">
                    <button class="btn-primary">Share Article</button>
                    <button class="btn-secondary">Save for Later</button>
                </div>
            </div>
        `,
        related: [1, 2, 6]
    }
};

// Open article modal
function openArticle(articleId) {
    const modal = document.getElementById('article-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalContent = document.getElementById('modal-content');
    
    const article = articles[articleId];
    if (article) {
        modalTitle.textContent = article.title;
        modalContent.innerHTML = article.content + getRelatedArticles(article.related);
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

// Close article modal
function closeArticle() {
    const modal = document.getElementById('article-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Get related articles HTML
function getRelatedArticles(relatedIds) {
    let html = `
        <div class="mt-12 pt-8 border-t border-dark-border">
            <h3 class="text-xl font-bold mb-6 text-white">Related Articles</h3>
            <div class="grid md:grid-cols-3 gap-4">
    `;
    
    relatedIds.forEach(id => {
        const article = articles[id];
        if (article) {
            html += `
                <div class="card p-4 cursor-pointer hover:border-accent transition-colors" onclick="openArticle(${id})">
                    <h4 class="font-semibold text-white mb-2">${article.title}</h4>
                    <button class="text-accent text-sm hover:text-white transition-colors">Read More →</button>
                </div>
            `;
        }
    });
    
    html += `
            </div>
        </div>
    `;
    
    return html;
}

// Search news articles
function searchNews(event) {
    const searchTerm = event.target.value.toLowerCase();
    const articles = document.querySelectorAll('.article-item, .featured-article');
    let visibleCount = 0;
    articles.forEach(article => {
        const title = article.querySelector('h3').textContent.toLowerCase();
        const content = article.querySelector('p').textContent.toLowerCase();
        const category = article.dataset.category.toLowerCase();
        
        if (title.includes(searchTerm) || content.includes(searchTerm) || category.includes(searchTerm)) {
            article.style.display = 'block';
            visibleCount++;
        } else {
            article.style.display = 'none';
        }
    });

    // Update article count
    const countElement = document.getElementById('article-count');
    if (countElement) {
        countElement.textContent = `${visibleCount} Articles`;
    }
    
    // Update pagination
    updateFilteredArticles();
}

// Filter by category (for category buttons)
function filterByCategory(category) {
    const articles = document.querySelectorAll('.article-item, .featured-article');
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    // Update active button styling
    categoryButtons.forEach(btn => {
        btn.classList.remove('bg-accent', 'text-dark-bg');
        btn.classList.add('bg-dark-card', 'border', 'border-dark-border', 'text-white');
    });
    
    // Add active styling to clicked button
    event.target.classList.remove('bg-dark-card', 'border', 'border-dark-border', 'text-white');
    event.target.classList.add('bg-accent', 'text-dark-bg');
    
    // Filter articles
    let visibleCount = 0;
    articles.forEach(article => {
        if (category === 'all') {
            article.style.display = 'block';
            visibleCount++;
        } else {
            const articleCategory = article.dataset.category;
            if (articleCategory === category) {
                article.style.display = 'block';
                visibleCount++;
            } else {
                article.style.display = 'none';
            }
        }
    });
    
    // Update article count
    const countElement = document.getElementById('article-count');
    if (countElement) {
        countElement.textContent = `${visibleCount} Articles`;
    }
    
    // Update pagination
    updateFilteredArticles();
}

// Filter articles
function filterArticles() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    const dateFilter = document.querySelector('select').value;
    const articles = document.querySelectorAll('.article-item');
    
    let visibleCount = 0;
    
    articles.forEach(article => {
        let show = true;
        
        // Category filter
        if (checkboxes.length > 0) {
            const categories = Array.from(checkboxes).map(cb => cb.value);
            const articleCategory = article.dataset.category;
            show = categories.includes(articleCategory);
        }
        
        // Date filter (simplified for demo)
        if (dateFilter && show) {
            const articleDate = new Date(article.dataset.date);
            const now = new Date();
            const diffDays = Math.floor((now - articleDate) / (1000 * 60 * 60 * 24));
            
            switch(dateFilter) {
                case 'today':
                    show = diffDays === 0;
                    break;
                case 'week':
                    show = diffDays <= 7;
                    break;
                case 'month':
                    show = diffDays <= 30;
                    break;
                case 'year':
                    show = diffDays <= 365;
                    break;
            }
        }
        
        article.style.display = show ? 'block' : 'none';
        if (show) visibleCount++;
    });
    
    const countElement = document.getElementById('article-count');
    if (countElement) {
        countElement.textContent = `${visibleCount} Articles`;
    }
    
    // Update pagination
    updateFilteredArticles();
}

// Sort articles
function sortArticles() {
    const sortValue = document.querySelector('select:last-of-type').value;
    const container = document.getElementById('articles-container');
    const articles = Array.from(container.querySelectorAll('.article-item'));
    
    articles.sort((a, b) => {
        switch(sortValue) {
            case 'latest':
                return new Date(b.dataset.date) - new Date(a.dataset.date);
            case 'oldest':
                return new Date(a.dataset.date) - new Date(b.dataset.date);
            case 'popular':
                // Simplified: would need view count data
                return 0;
            case 'trending':
                // Simplified: would need trending algorithm
                return 0;
            default:
                return 0;
        }
    });
    
    articles.forEach(article => container.appendChild(article));
}

// Set view mode
function setViewMode(mode) {
    const container = document.getElementById('articles-container');
    if (mode === 'list') {
        container.className = 'space-y-4';
    } else {
        container.className = 'grid md:grid-cols-2 gap-6';
    }
}

// Pagination variables
let currentPage = 1;
const articlesPerPage = 6;
let filteredArticles = [];

// Initialize pagination
function initializePagination() {
    const allArticles = document.querySelectorAll('.article-item, .featured-article');
    filteredArticles = Array.from(allArticles).filter(article => article.style.display !== 'none');
    updatePagination();
}

// Update pagination display
function updatePagination() {
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
    const paginationContainer = document.querySelector('.flex.justify-center.mt-12.space-x-2');
    
    if (!paginationContainer) return;
    
    // Clear existing pagination
    paginationContainer.innerHTML = '';
    
    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-white hover:bg-accent transition-colors';
    prevBtn.textContent = 'Previous';
    prevBtn.onclick = () => changePage(currentPage - 1);
    prevBtn.disabled = currentPage === 1;
    if (currentPage === 1) {
        prevBtn.classList.add('opacity-50', 'cursor-not-allowed');
    }
    paginationContainer.appendChild(prevBtn);
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = i === currentPage 
            ? 'px-4 py-2 bg-accent rounded-lg text-white'
            : 'px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-white hover:bg-accent transition-colors';
        pageBtn.textContent = i;
        pageBtn.onclick = () => changePage(i);
        paginationContainer.appendChild(pageBtn);
    }
    
    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-white hover:bg-accent transition-colors';
    nextBtn.textContent = 'Next';
    nextBtn.onclick = () => changePage(currentPage + 1);
    nextBtn.disabled = currentPage === totalPages;
    if (currentPage === totalPages) {
        nextBtn.classList.add('opacity-50', 'cursor-not-allowed');
    }
    paginationContainer.appendChild(nextBtn);
}

// Change page
function changePage(page) {
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
    
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    
    // Hide all articles
    const allArticles = document.querySelectorAll('.article-item, .featured-article');
    allArticles.forEach(article => article.style.display = 'none');
    
    // Show articles for current page
    const startIndex = (currentPage - 1) * articlesPerPage;
    const endIndex = startIndex + articlesPerPage;
    
    for (let i = startIndex; i < endIndex && i < filteredArticles.length; i++) {
        filteredArticles[i].style.display = 'block';
    }
    
    // Update pagination buttons
    updatePagination();
    
    // Scroll to top of articles
    const articlesContainer = document.getElementById('articles-container');
    if (articlesContainer) {
        articlesContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Update filtered articles and reset pagination
function updateFilteredArticles() {
    const allArticles = document.querySelectorAll('.article-item, .featured-article');
    filteredArticles = Array.from(allArticles).filter(article => article.style.display !== 'none');
    currentPage = 1;
    updatePagination();
    changePage(1);
}

// Initialize scroll animations for news page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize pagination
    initializePagination();
    
    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeArticle();
        }
    });
    
    // Close modal on background click
    document.getElementById('article-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeArticle();
        }
    });
});
