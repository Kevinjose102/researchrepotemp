const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const resultsDiv = document.getElementById('results');

searchBtn.addEventListener('click', async () => {
    const query = searchInput.value.trim();
    if (!query) return;

    resultsDiv.innerHTML = "Loading...";
    try {
        const res = await fetch(`http://localhost:5000/api/papers?query=${query}`);
        const papers = await res.json();

        if (papers.length === 0) {
            resultsDiv.innerHTML = "No papers found.";
            return;
        }

        resultsDiv.innerHTML = papers.map(paper => `
            <div class="paper">
                <h3>${paper.title}</h3>
                <p><strong>Authors:</strong> ${paper.authors.join(', ')}</p>
                <p>${paper.abstract}</p>
                <a href="${paper.link}" target="_blank">View Paper</a>
            </div>
        `).join('');
    } catch (err) {
        resultsDiv.innerHTML = "Error fetching papers.";
        console.error(err);
    }
});
