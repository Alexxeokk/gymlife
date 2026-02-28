/*  ---------------------------------------------------
  Template Name: Gym
  Description:  Gym Fitness HTML Template
  Author: Colorlib
  Author URI: https://colorlib.com
  Version: 1.0
  Created: Colorlib
---------------------------------------------------------  */

'use strict';

(function ($) {

    /*------------------
        Preloader
    --------------------*/
    $(window).on('load', function () {
        $(".loader").fadeOut();
        $("#preloder").delay(200).fadeOut("slow");
    });

    /*------------------
        Background Set
    --------------------*/
    $('.set-bg').each(function () {
        var bg = $(this).data('setbg');
        $(this).css('background-image', 'url(' + bg + ')');
    });

    //Canvas Menu
    $(".canvas-open").on('click', function () {
        $(".offcanvas-menu-wrapper").addClass("show-offcanvas-menu-wrapper");
        $(".offcanvas-menu-overlay").addClass("active");
    });

    $(".canvas-close, .offcanvas-menu-overlay").on('click', function () {
        $(".offcanvas-menu-wrapper").removeClass("show-offcanvas-menu-wrapper");
        $(".offcanvas-menu-overlay").removeClass("active");
    });

    // Search model
    $('.search-switch').on('click', function () {
        $('.search-model').fadeIn(400);
    });

    $('.search-close-switch').on('click', function () {
        $('.search-model').fadeOut(400, function () {
            $('#search-input').val('');
        });
    });

    //Masonary
    $('.gallery').masonry({
        itemSelector: '.gs-item',
        columnWidth: '.grid-sizer',
        gutter: 10
    });

    /*------------------
        Navigation
    --------------------*/
    $(".mobile-menu").slicknav({
        prependTo: '#mobile-menu-wrap',
        allowParentLinks: true
    });

    /*------------------
        Carousel Slider
    --------------------*/
    var hero_s = $(".hs-slider");
    hero_s.owlCarousel({
        loop: true,
        margin: 0,
        nav: true,
        items: 1,
        dots: false,
        animateOut: 'fadeOut',
        animateIn: 'fadeIn',
        navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
        smartSpeed: 1200,
        autoHeight: false,
        autoplay: false
    });

    /*------------------
        Team Slider
    --------------------*/
    $(".ts-slider").owlCarousel({
        loop: true,
        margin: 0,
        items: 3,
        dots: true,
        dotsEach: 2,
        smartSpeed: 1200,
        autoHeight: false,
        autoplay: true,
        responsive: {
            320: {
                items: 1,
            },
            768: {
                items: 2,
            },
            992: {
                items: 3,
            }
        }
    });

    /*------------------
        Testimonial Slider
    --------------------*/
    $(".ts_slider").owlCarousel({
        loop: true,
        margin: 0,
        items: 1,
        dots: false,
        nav: true,
        navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
        smartSpeed: 1200,
        autoHeight: false,
        autoplay: true
    });

    /*------------------
        Image Popup
    --------------------*/
    $('.image-popup').magnificPopup({
        type: 'image'
    });

    /*------------------
        Video Popup
    --------------------*/
    $('.video-popup').magnificPopup({
        type: 'iframe'
    });

    /*------------------
        Barfiller
    --------------------*/
    $('#bar1').barfiller({
        barColor: '#ffffff',
        duration: 2000
    });
    $('#bar2').barfiller({
        barColor: '#ffffff',
        duration: 2000
    });
    $('#bar3').barfiller({
        barColor: '#ffffff',
        duration: 2000
    });

    $('.table-controls ul li').on('click', function () {
        var tsfilter = $(this).data('tsfilter');
        $('.table-controls ul li').removeClass('active');
        $(this).addClass('active');

        if (tsfilter == 'all') {
            $('.class-timetable').removeClass('filtering');
            $('.ts-meta').removeClass('show');
        } else {
            $('.class-timetable').addClass('filtering');
        }
        $('.ts-meta').each(function () {
            $(this).removeClass('show');
            if ($(this).data('tsmeta') == tsfilter) {
                $(this).addClass('show');
            }
        });
    });

    document.getElementById('bmiForm').addEventListener('submit', function (e) {
        e.preventDefault();

        const heightCm = parseFloat(document.getElementById('height').value);
        const weightKg = parseFloat(document.getElementById('weight').value);
        const age = parseInt(document.getElementById('age').value);
        const gender = document.getElementById('gender').value;

        if (!heightCm || !weightKg || !age || !gender) {
            alert('Por favor, preencha todos os campos corretamente.');
            return;
        }

        // Converter altura de cm para metros
        const heightM = heightCm / 100;

        // Fórmula do IMC: peso / (altura²)
        const bmi = (weightKg / (heightM * heightM)).toFixed(2);

        // Classificação do IMC (padrão OMS)
        let status = '';
        let color = '';

        if (bmi < 18.5) {
            status = 'Abaixo do peso';
            color = '#ff9800'; // laranja
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            status = 'Saudável';
            color = '#4caf50'; // verde
        } else if (bmi >= 25 && bmi <= 29.9) {
            status = 'Sobrepeso';
            color = '#ff9800'; // laranja
        } else if (bmi >= 30 && bmi <= 34.9) {
            status = 'Obesidade Grau I';
            color = '#f44336'; // vermelho
        } else if (bmi >= 35 && bmi <= 39.9) {
            status = 'Obesidade Grau II';
            color = '#d32f2f'; // vermelho escuro
        } else {
            status = 'Obesidade Grau III';
            color = '#b71c1c'; // vermelho muito escuro
        }

        // Mostrar resultado com animação suave
        const resultDiv = document.getElementById('result');
        document.getElementById('bmiValue').innerHTML = `Seu IMC é: <strong>${bmi}</strong>`;
        document.getElementById('bmiStatus').textContent = status;
        document.getElementById('bmiStatus').style.color = color;

        resultDiv.style.backgroundColor = color + '22'; // cor suave de fundo
        resultDiv.style.border = `2px solid ${color}`;
        resultDiv.style.display = 'block';

        // Rolagem suave até o resultado (opcional)
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });


})(jQuery);