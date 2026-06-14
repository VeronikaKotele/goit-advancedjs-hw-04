import axios from 'axios';

export function getImagesByQuery(query) {
    var API_KEY = '56249850-2890ef4ae395e56110e799aa8';
    var URL = "https://pixabay.com/api/?key="
        + API_KEY
        + "&q="+encodeURIComponent(query)
        + "&image_type=photo"
        + "&orientation=horizontal"
        + "&safesearch=true";

    return axios.get(URL)
    .then((response) => {
        if (!response || response.status !== 200) {
            throw new Error(`HTTP error! status: ${response ? response.status : 'unknown'}`);
        }
        return response.data;
    })
    .catch((error) => {
        console.error(error);
        return null;
    });
}