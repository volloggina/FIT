const swiper1 = new Swiper('.swiper1', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 10,
    // initialSlide: ,
    centeredSlides: true,
   
    pagination: {
        el: '.pagination1',
        clickable: true
    },

    // breakpoints: {
    //     1200: {
    //         slidesPerView: 4,
    //         spaceBetween: 10,
    //     },
    //     886: {
    //         slidesPerView: 3,
    //         spaceBetween: 10,
    //     },
    //     559: {
    //         slidesPerView: 2,
    //         spaceBetween: 10,
    //     }
    // },

    navigation: {                     
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

const swiper2 = new Swiper('.swiper2', {
    // loop: true,
    slidesPerView: 1,
    spaceBetween: 20,
    initialSlide: 1,
    centeredSlides: true,
   
    pagination: {
        el: '.pagination2',
        clickable: true
    },

    breakpoints: {
        1200: {
            slidesPerView: 3,
            spaceBetween: 20,
            centeredSlides: false,
        },
        886: {
            slidesPerView: 2,
            spaceBetween: 20,
            centeredSlides: false,
        },
        559: {
            slidesPerView: 1,
            spaceBetween: 10,
            centeredSlides: true,
        }
    },

    // navigation: {                     
    //     nextEl: ".swiper-button-next",
    //     prevEl: ".swiper-button-prev",
    // },
});

document.querySelector('.show-more-btn').addEventListener('click', function() {
    const textContent = document.querySelector('.text-content');
    const button = this;
    
    if (textContent.classList.contains('collapsed')) {
        // Показываем весь текст
        textContent.classList.remove('collapsed');
        textContent.classList.add('expanded');
        button.textContent = 'Свернуть';
    } else {
        // Скрываем часть текста
        textContent.classList.remove('expanded');
        textContent.classList.add('collapsed');
        button.textContent = 'Показать еще';
    }
});




// JavaScript для работы кнопки
document.addEventListener('DOMContentLoaded', function() {
    const showMoreBtn2 = document.getElementById('showMoreBtn2');
    const hiddenItems = document.querySelectorAll('.hidden-item');
    let isExpanded = false;

    showMoreBtn2.addEventListener('click', function() {
        if (!isExpanded) {
            // Показываем скрытые элементы
            hiddenItems.forEach(item => {
                item.classList.add('show');
            });
            showMoreBtn2.textContent = 'Скрыть';
            isExpanded = true;
        } else {
            // Скрываем элементы
            hiddenItems.forEach(item => {
                item.classList.remove('show');
            });
            showMoreBtn2.textContent = 'Показать больше';
            isExpanded = false;
        }
    });
});