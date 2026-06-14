import SimpleLightbox from "simplelightbox/dist/simple-lightbox.esm";
import "simplelightbox/dist/simple-lightbox.min.css";

const refs = {
    galleryList: document.querySelector('.gallery'),
    preloader: document.querySelector('.loader'),
}

let lightboxInstance = new SimpleLightbox('.gallery .gallery-link', {
    captionsData: 'alt',
    captionDelay: 250,
});

const makeGalleryItem = ({
    webformatURL,
    largeImageURL,
    tags,
    likes,
    views,
    comments,
    downloads }) => {

    return `
        <li class="gallery-card">
          <a class="gallery-link" href="${largeImageURL}">
            <img class="gallery-img" src="${webformatURL}" alt="${tags}" />
            <div class="gallery-info">
              <p class="info-item">
                <b>Likes</b><br>${likes}
              </p>
              <p class="info-item">
                <b>Views</b><br>${views}
              </p>
              <p class="info-item">
                <b>Comments</b><br>${comments}
              </p>
              <p class="info-item">
                <b>Downloads</b><br>${downloads}
              </p>
            </div>
          </a>
        </li>
    `;
};

export function createGallery(images) //Ця функція повинна приймати масив images, створювати HTML-розмітку для галереї, додавати її в контейнер галереї та викликати метод екземпляра SimpleLightbox refresh(). Нічого не повертає.
{
    const galleryItems = images
        .map(makeGalleryItem);

    refs.galleryList.innerHTML = galleryItems.join('');

    lightboxInstance.destroy();
    lightboxInstance = new SimpleLightbox('.gallery .gallery-link', {
        captionsData: 'alt',
        captionDelay: 250,
    });
}

export function clearGallery() //Ця функція нічого не приймає та повинна очищати вміст контейнера галереї. Нічого не повертає.
{
    refs.galleryList.innerHTML = '';
}

export function showLoader() //Ця функція нічого не приймає, повинна додавати клас для відображення лоадера. Нічого не повертає.
{
    refs.preloader.classList.add('is-active');
}

export function hideLoader() //Ця функція нічого не приймає, повинна прибирати клас для відображення лоадера. Нічого не повертає.
{
    refs.preloader.classList.remove('is-active');
}