const API_URL = 'https://api.onchainassistance.org'; // Your backend URL

async function getRedirects() {
    try {
        const response = await fetch(`${API_URL}`);
        if (!response.ok) throw new Error('API error');
        return await response.json();
    } catch (error) {
        console.error('Failed to load redirects:', error);
        return {};
    }
}

async function handleRedirect() {
    const slug = window.location.pathname.slice(1).toLowerCase();
    
    if (slug && slug !== '7h154dm1n' && slug !== 'index.html' && !slug.includes('.')) {
        const redirects = await getRedirects();
        const destination = redirects[slug];
        
        if (destination) {
            window.location.href = destination;
        } else {
            document.body.innerHTML = `
                <h1>🔗 Redirect Not Found</h1>
                <p>No redirect defined for "/${slug}"</p>
                <a href="/7h154dm1n">Go to Admin Panel</a>
                <style>body{font-family:Arial;text-align:center;padding:2rem}</style>
            `;
        }
    }
}



handleRedirect();