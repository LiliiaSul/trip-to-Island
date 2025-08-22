$(document).ready(function () {
    const videoIframe = $('.video iframe');
    const videoButton = $('.video-action');
    $('.video').click(function () {
        if (videoIframe.css('display') === 'none') {
            videoButton.hide();
            videoIframe.css('display', 'block');
        } else {
            videoButton.show();
            videoIframe.css('display', 'none');
        }
    });


    function createSlider(slideClass, prevButtonClass, nextButtonClass, imagesClass, containerClass) {

        const slideCount = $(imagesClass).length;
        let currentIndex = 0;
        const prevButton = $(prevButtonClass);
        const nextButton = $(nextButtonClass);

        function showSlide(index) {
            if (index < 0) {
                index = slideCount - 1;
            } else if (index >= slideCount) {
                index = 0;
            }
            $(imagesClass + ', ' + slideClass).hide();
            $(containerClass + ' .slide-' + (index + 1)).show();
            currentIndex = index;
        }

        prevButton.click(function () {
            showSlide(currentIndex - 1);
        })

        nextButton.click(function () {
            showSlide(currentIndex + 1);
        })
    }

    createSlider('.program-info', '.program-btn-prev', '.program-btn-next',
        '.program-image', '.program');

    createSlider('.reviews-info', '.reviews-btn-prev', '.reviews-btn-next',
        '.reviews-image', '.reviews');


    const desktopSwiper = new Swiper('.gallery-swiper-desktop', {
        loop: true,
        pagination: {
            el: '.desktop-bullets',
            clickable: true
        }
    });

    $('.desktop-pagination .gallery-pagination-prev').click(() => {
        desktopSwiper.slidePrev();
    });

    $('.desktop-pagination .gallery-pagination-next').click(() => {
        desktopSwiper.slideNext();
    });


    const mobileSwiper = new Swiper('.gallery-swiper-mobile', {
        loop: true,
        pagination: {
            el: '.mobile-bullets',
            clickable: true
        }
    });

    $('.mobile-pagination .gallery-pagination-prev').click(() => {
        mobileSwiper.slidePrev();
    });

    $('.mobile-pagination .gallery-pagination-next').click(() => {
        mobileSwiper.slideNext();
    });


    $('.image-popup-vertical-fit').magnificPopup({
        type: 'image',
        closeOnContentClick: true,
        mainClass: 'mfp-img-mobile',
        image: {
            verticalFit: true
        }
    });

    const placesMapBtn = $('.places-map-btn');
    placesMapBtn.click(function () {
        placesMapBtn.removeClass('places-map-selected');
        $(this).addClass('places-map-selected');

        $('.places-info').hide();
        $('#place-' + $(this).data('value')).show();
    });

    $('.main-btn').click(function () {
        $('.order')[0].scrollIntoView({behavior: 'smooth'});
    });

    $('.second-btn').click(function () {
        $('.video')[0].scrollIntoView({behavior: 'smooth'});
    });

    let phone = $('#phone');
    $('#submit').click(function () {
        let orderForm = $('.order-form');
        let orderText = $('.order h2');
        let hideBlock = $('.hide-block');
        let options = $('#options');
        let selectedValue = $('input[name="people"]:checked').val();
        let label = $('input[type="radio"] + label');
        let name = $('#name');
        let hasError = false;

        $('.order-input').removeClass('order-input-error');
        label.removeClass('order-input-error');
        $('.error-input').hide();

        if (!selectedValue) {
            options.next().show();
            label.addClass('order-input-error');
            hasError = true;
        }

        if (!name.val()) {
            name.next().show();
            name.addClass('order-input-error');
            hasError = true;
        }

        if (!phone.val()) {
            phone.next().show();
            phone.addClass('order-input-error');
            hasError = true;
        }

        if (!hasError) {
            $.ajax({
                method: "POST",
                url: "https://testologia.ru/checkout",
                data: {count: selectedValue, name: name.val(), phone: phone.val()}
            })
                .done(function (msg) {
                    if (msg.success) {
                        orderText.hide();
                        orderForm.hide();
                        hideBlock.css('display', 'flex');

                        setTimeout(() => {
                            orderForm[0].reset();
                            orderText.show();
                            orderForm.show();
                            hideBlock.css('display', 'none');
                        }, 5000);

                    } else {
                        alert('Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ');
                    }
                });
        }
    });

    new WOW({
        animateClass: 'animate__animated',
    }).init();

    phone.inputmask({"mask": "(999) 999-999-999"});


    let menu = $('.menu');
    $('#burger').click(function () {
        menu.addClass('open');
    })

    $('.menu *').click(function () {
        menu.removeClass('open');
    })

    const btnUp = {
        el: $('.btn-up'),
        show() {
            this.el.removeClass('btn-up-hide');
        },
        hide() {
            this.el.addClass('btn-up-hide');
        },
        addEventListener() {
            $(window).on('scroll', () => {
                const scrollY = window.scrollY || document.documentElement.scrollTop;
                scrollY > 2000 ? this.show() : this.hide();
            });
            $('.btn-up').click(function () {
                window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: "smooth"
                });
            })
        }
    }
    btnUp.addEventListener();

});