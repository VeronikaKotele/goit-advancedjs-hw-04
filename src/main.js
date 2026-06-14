import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import { createGallery, clearGallery, showLoader, hideLoader } from "./js/render-functions";
import { getImagesByQuery } from "./js/pixabay-api";

const refs = {
    searchForm: document.querySelector('.form'),
    galleryList: document.querySelector('.gallery'),
    preloader: document.querySelector('.loader'),
};

const onSearchFormSubmit = async event => {
    event.preventDefault();
    const { target: searchFormEl } = event;
    const searchedQuery = searchFormEl.elements.search_text.value.trim();

    if (!searchedQuery) {
        iziToast.show({
            title: 'Hey',
            message: 'What would you like to add?'
        });
        return;
    }

    clearGallery();
    showLoader();

    getImagesByQuery(searchedQuery)
    .then(data => {
        if (data && data.totalHits > 0) {
            createGallery(data.hits);
            iziToast.show({
                title: 'Success',
                message: `Found ${data.totalHits} images!`
            });
        } else {
            throw new Error('Sorry, there are no images matching your search query. Please try again!');
        }
    })
    .catch(err => {
        iziToast.show({
            title: 'Error',
            message: 'Sorry, a problem occurred while fetching images. Please try again later.',
        });
        console.error(err);
    })
    .finally(() => {
      hideLoader();
    });
};

refs.searchForm.addEventListener('submit', onSearchFormSubmit);