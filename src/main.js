import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import {
    createGallery,
    clearGallery,
    showLoader,
    hideLoader,
    showLoadMoreButton,
    hideLoadMoreButton,
    showEndOfResultsMessage,
    hideEndOfResultsMessage,
 } from "./js/render-functions";
import { getImagesByQuery } from "./js/pixabay-api";

const refs = {
    searchForm: document.querySelector('.form'),
    galleryList: document.querySelector('.gallery'),
    preloader: document.querySelector('.loader'),
    loadMoreButton: document.querySelector('.load-more'),
};

const constants = {
    imagesPerPage: 15,
};

const state = {
    currentPage: 1,
    currentQuery: "",
    maxPages: 0,
}

async function loadImages() {
    showLoader();
    hideLoadMoreButton();
    hideEndOfResultsMessage();

    try
    {
        const data = await getImagesByQuery(
            state.currentQuery,
            state.currentPage,
            constants.imagesPerPage);
        
        if (state.currentPage == 1) {
            if (data && data.totalHits > 0) {
                state.maxPages = Math.ceil(
                    data.totalHits / constants.imagesPerPage);
            } else {
                state.maxPages = 0;
            }
        }
        
        if (data && data.hits && data.hits.length > 0) {
            createGallery(data.hits);
            iziToast.show({
                title: 'Success',
                message: `Found ${data.totalHits} images!`
            });
        } else {
            throw new Error('Sorry, there are no images matching your search query. Please try again!');
        }
    }
    catch(err) {
        iziToast.show({
            title: 'Error',
            message: 'Sorry, a problem occurred while fetching images. Please try again later.',
        });
        console.error(err);
    }
    finally {
        hideLoader();
        if (state.currentPage < state.maxPages) {
            showLoadMoreButton();
        } else {
            showEndOfResultsMessage();
        }
    }
}

const onSearchFormSubmit = async event => {
    event.preventDefault();
    clearGallery();

    const searchedQuery = refs.searchForm.elements.search_text.value.trim();

    if (!searchedQuery) {
        iziToast.show({
            title: 'Hey',
            message: 'What would you like to add?'
        });
        return;
    }

    state.currentPage = 1;
    state.currentQuery = searchedQuery;
    loadImages();
};

const onLoadMoreButtonClick = async (event) => {
    event.preventDefault();
    state.currentPage += 1;

    await loadImages();

    const galleryBox = refs.galleryList.getBoundingClientRect();

    if (galleryBox) {
        const { height: galleryHeight } = galleryBox;

        window.scrollBy({
            top: galleryHeight,
            behavior: 'smooth',
        });
    }
};

refs.searchForm.addEventListener('submit', onSearchFormSubmit);
refs.loadMoreButton.addEventListener('click', onLoadMoreButtonClick);