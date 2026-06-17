import{r as e}from"./assets/rolldown-runtime-QTnfLwEv.js";import{n as t,r as n,t as r}from"./assets/vendor-BpTRa9aL.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var i=e(n(),1),a={galleryList:document.querySelector(`.gallery`),preloader:document.querySelector(`.loader`),loadMoreButton:document.querySelector(`.load-more`),endMessage:document.querySelector(`.end-message`)},o=new t(`.gallery .gallery-link`,{captionsData:`alt`,captionDelay:250}),s=({webformatURL:e,largeImageURL:t,tags:n,likes:r,views:i,comments:a,downloads:o})=>`
        <li class="gallery-card">
          <a class="gallery-link" href="${t}">
            <img class="gallery-img" src="${e}" alt="${n}" />
            <div class="gallery-info">
              <p class="info-item">
                <b>Likes</b><br>${r}
              </p>
              <p class="info-item">
                <b>Views</b><br>${i}
              </p>
              <p class="info-item">
                <b>Comments</b><br>${a}
              </p>
              <p class="info-item">
                <b>Downloads</b><br>${o}
              </p>
            </div>
          </a>
        </li>
    `;async function c(e){let n=e.map(s);a.galleryList.insertAdjacentHTML(`beforeend`,n.join(``)),o.destroy(),o=new t(`.gallery .gallery-link`,{captionsData:`alt`,captionDelay:250})}function l(){a.galleryList.innerHTML=``}function u(){a.preloader.classList.add(`is-active`)}function d(){a.preloader.classList.remove(`is-active`)}function f(){a.loadMoreButton.classList.add(`is-active`)}function p(){a.loadMoreButton.classList.remove(`is-active`)}function m(){a.endMessage.classList.add(`is-active`)}function h(){a.endMessage.classList.remove(`is-active`)}async function g(e,t,n){var i=`https://pixabay.com/api/?key=56249850-2890ef4ae395e56110e799aa8&q=`+encodeURIComponent(e)+`&image_type=photo&orientation=horizontal&safesearch=true&page=`+t+`&per_page=`+n;try{let e=await r.get(i);if(!e||e.status!==200)throw Error(`HTTP error! status: ${e?e.status:`unknown`}`);return e.data}catch(e){return console.error(e),null}}var _={searchForm:document.querySelector(`.form`),galleryList:document.querySelector(`.gallery`),preloader:document.querySelector(`.loader`),loadMoreButton:document.querySelector(`.load-more`)},v={imagesPerPage:15},y={currentPage:1,currentQuery:``,maxPages:0};async function b(){u(),p(),h();try{let e=await g(y.currentQuery,y.currentPage,v.imagesPerPage);if(y.currentPage==1&&(e&&e.totalHits>0?y.maxPages=Math.ceil(e.totalHits/v.imagesPerPage):y.maxPages=0),e&&e.hits&&e.hits.length>0)c(e.hits),i.default.show({title:`Success`,message:`Found ${e.totalHits} images!`});else throw Error(`Sorry, there are no images matching your search query. Please try again!`)}catch(e){i.default.show({title:`Error`,message:`Sorry, a problem occurred while fetching images. Please try again later.`}),console.error(e)}finally{d(),y.currentPage<y.maxPages?f():m()}}_.searchForm.addEventListener(`submit`,async e=>{e.preventDefault(),l();let t=_.searchForm.elements.search_text.value.trim();if(!t){i.default.show({title:`Hey`,message:`What would you like to add?`});return}y.currentPage=1,y.currentQuery=t,b()}),_.loadMoreButton.addEventListener(`click`,async e=>{e.preventDefault(),y.currentPage+=1,await b();let t=_.galleryList.getBoundingClientRect();if(t){let{height:e}=t;window.scrollBy({top:e,behavior:`smooth`})}});
//# sourceMappingURL=index.js.map