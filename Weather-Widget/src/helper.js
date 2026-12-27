const UNSPLASH_API = import.meta.env.VITE_UNSPLASH_API_URL;
const API_KEY = import.meta.env.VITE_UNSPLASH_API_KEY;

let getWeatherImage = async (desc) => {
    let response = await fetch(
        `${UNSPLASH_API}?query=${encodeURIComponent(desc)}&per_page=1&client_id=${API_KEY}`
    );
    if (!response.ok) {
        return "";
    }
    let jsonResponse = await response.json();
    let imageUrl = jsonResponse.results?.[0]?.urls?.small || "";
    return imageUrl;
};

export { getWeatherImage };