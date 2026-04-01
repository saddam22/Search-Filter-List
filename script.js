const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const items = document.querySelectorAll('.item');
let currentCategory = 'all';

//Search Filter
searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase();
    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        const categoryMatch = currentCategory === 'all' || item.dataset.category === currentCategory;
        if (text.includes(searchTerm) && categoryMatch) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
});

//Category Filter
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        currentCategory = btn.dataset.category;
        searchInput.value = ''; // Optional: reset search bar
        items.forEach(item => {
            if (currentCategory === 'all' || item.dataset.category === currentCategory) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        });
    });
});