// News and Articles JavaScript

// Open article page
function openArticle(articleId) {
    // Navigate to article page with hash
    window.location.href = `article.html#${articleId}`;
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

            switch (dateFilter) {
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
        switch (sortValue) {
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
document.addEventListener('DOMContentLoaded', function () {
    // initScrollAnimations(); // Removed as it's already called in script.js
    initializePagination();

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            // closeArticle(); // No longer needed
        }
    });

    const articleModal = document.getElementById('article-modal');
    if (articleModal) {
        articleModal.addEventListener('click', function (e) {
            if (e.target === this) {
                // closeArticle(); // No longer needed
            }
        });
    }
});
