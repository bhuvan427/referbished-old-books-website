// Catalog Page Logic
let filteredBooks = booksData;

function loadCatalog() {
    displayBooks(filteredBooks, 'catalogBooks');
    updateResultsCount();
}

function filterBooks() {
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    
    filteredBooks = booksData.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchQuery) || 
                            book.author.toLowerCase().includes(searchQuery);
        const matchesCategory = categoryFilter === 'all' || book.category === categoryFilter;
        
        return matchesSearch && matchesCategory;
    });
    
    displayBooks(filteredBooks, 'catalogBooks');
    updateResultsCount();
    
    // Show/hide no results message
    const noResults = document.getElementById('noResults');
    if (filteredBooks.length === 0) {
        noResults.style.display = 'block';
        document.getElementById('catalogBooks').style.display = 'none';
    } else {
        noResults.style.display = 'none';
        document.getElementById('catalogBooks').style.display = 'grid';
    }
}

function updateResultsCount() {
    const resultsCount = document.getElementById('resultsCount');
    resultsCount.textContent = `Showing ${filteredBooks.length} ${filteredBooks.length === 1 ? 'book' : 'books'}`;
}

function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = 'all';
    filterBooks();
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    loadCatalog();
    
    document.getElementById('searchInput').addEventListener('input', filterBooks);
    document.getElementById('categoryFilter').addEventListener('change', filterBooks);
});