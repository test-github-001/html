'use strict'

// контейнер со слайдером
const slider = document.getElementById('main-slider')
const sliderImages = slider.querySelectorAll('img')

const sliderTimer = document.getElementById('slider-timer')

const SLIDE_TIME = 3
let slideTimeout = SLIDE_TIME
sliderTimer.innerText = slideTimeout

// 
let sliderIntervalId = setInterval( countTimeSlide, 1000 )

// порядковый номер открытого слайда
let openIndex = sliderImages.length - 1

function countTimeSlide() {
    slideTimeout--
    sliderTimer.innerText = slideTimeout
    if (slideTimeout === 0) {
        slideTimeout = SLIDE_TIME
        sliderTimer.innerText = slideTimeout
        moveSlide()
    }
}

function moveSlide() {
    if (openIndex > 0) {
        sliderImages[openIndex].classList.add('move-left')
        openIndex--
    }
    else {
        while (openIndex < sliderImages.length - 1) {
            openIndex++
            sliderImages[openIndex].classList.remove('move-left')
        }
    }
}