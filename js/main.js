let timer = null;
let clock = [{ seconds: 55, minutes: 59, hours: 11, time: "AM" }];

const clockSection = document.getElementById("clock-section");
function renderClock() {
  return clock.map((el) => {
    return `  <div class="clock">
          <p class="hours">${el.hours}</p>
          <span>:</span>
          <p class="minutes">${el.minutes}</p>
          <span>:</span>
          <p class="seconds">${el.seconds}</p>
          <span class="time">${el.time}</span>
        </div>
        <button class="start">start</button>
        <button class="end">stop</button>
        <button class="reset">reset</button>`;
  });
}

clockSection.innerHTML = renderClock();

const end = document.querySelector(".end"),
  start = document.querySelector(".start"),
  reset = document.querySelector(".reset"),
  hours = document.querySelector(".hours"),
  seconds = document.querySelector(".seconds"),
  minutes = document.querySelector(".minutes");

function check() {
  return clock.forEach((el) => {
    if (el.hours < 12) {
      el.time = "AM";
    } else {
      el.time = "PM";
    }
    document.querySelector(".time").textContent = el.time;
  });
}
start.addEventListener("click", () => {
  timer = setInterval(() => {
    clock.forEach((el) => {
      el.seconds++;
      if (el.seconds === 60) {
        el.seconds = 0;
        el.minutes++;
      }
      if (el.minutes === 60) {
        el.minutes = 0;
        el.hours++;
      }
      if (el.hours === 24) {
        el.hours = 0;
      }
      seconds.innerText = el.seconds;
      minutes.innerText = el.minutes;
      hours.innerText = el.hours;
      check();
    });
  }, 1000);
});
end.addEventListener("click", () => {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
});
reset.addEventListener("click", () => {
  clock.forEach((el) => {
    el.seconds = 0;
    el.minutes = 0;
    el.hours = 0;
    el.time = "";
    seconds.innerText = el.seconds;
    minutes.innerText = el.minutes;
    hours.innerText = el.hours;
  });
});

check();

(function initSliderFn() {
  const slides = document.querySelectorAll(".slide"),
    sliderWrapper = document.querySelector(".slider-wrapper"),
    prevBtn = document.querySelector(".slider-nav .prev"),
    nextBtn = document.querySelector(".slider-nav .next");

  let activeIndex = 0,
    slideIntervalId = null;

  function renderClasses() {
    slides.forEach((slide, index) => {
      if (index === activeIndex) {
        slide.classList.add("active");
      } else {
        slide.classList.remove("active");
      }
    });
  }
  renderClasses();

  function goToNextSlide() {
    if (activeIndex === slides.length - 1) {
      activeIndex = 0;
    } else {
      activeIndex++;
    }
    renderClasses();
  }

  function goToPrevSlide() {
    if (activeIndex === 0) {
      activeIndex = slides.length - 1;
    } else {
      activeIndex--;
    }
    renderClasses();
  }

  function stopAutoSlide() {
    if (slideIntervalId) {
      clearInterval(slideIntervalId);
      slideIntervalId = null;
    }
  }

  function startAutoSlide() {
    stopAutoSlide(); //
    slideIntervalId = setInterval(goToNextSlide, 5000);
  }

  function handleManualSlide() {
    stopAutoSlide();
    startAutoSlide();
  }

  startAutoSlide();

  sliderWrapper.addEventListener("mouseenter", stopAutoSlide);
  sliderWrapper.addEventListener("mouseleave", startAutoSlide);

  nextBtn.addEventListener("click", () => {
    goToNextSlide();
    handleManualSlide();
  });

  prevBtn.addEventListener("click", () => {
    goToPrevSlide();
    handleManualSlide();
  });

  document.addEventListener("keyup", (e) => {
    if (e.code === "ArrowRight") {
      goToNextSlide();
      handleManualSlide();
    }

    if (e.code === "ArrowLeft") {
      goToPrevSlide();
      handleManualSlide();
    }
  });
})();
