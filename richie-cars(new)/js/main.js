// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
const homePage = document.getElementById("homePage");
if (menuBtn) {
  menuBtn.onclick = function () {
    menu.classList.toggle("active");
    menuBtn.classList.toggle("active");
    body.classList.toggle("active");
  };
  window.onclick = function (event) {
    if (event.target == menu) {
      menu.classList.remove("active");
      menuBtn.classList.remove("active");
      body.classList.remove("active");
    }
  };
}

// menu end
// scroll start
let header = document.getElementById("header");
function scrollFunc() {
  if (window.pageYOffset >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
const links = document.querySelectorAll(".links");
const sections = document.querySelectorAll(".anchor");
function changeLinkState() {
  let index = sections.length;
  while (--index && window.scrollY + 100 < sections[index].offsetTop) {}
  links.forEach((link) => link.classList.remove("active"));
  links[index]?.classList.add("active");
}
links.forEach((e) => {
  onLinkClick(e);
});
function onLinkClick(linkItem) {
  linkItem.addEventListener("click", function () {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
  });
}
window.addEventListener("scroll", function () {
  if (homePage) {
    changeLinkState();
  }
  scrollFunc();
});
// scroll end
// sliders start
$(function () {
  $(".models__inner-slider").slick({
    infinite: false,
    slidesToShow: 3.3,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    speed: 600,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 930,
        settings: {
          slidesToShow: 2.5,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 750,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 1.1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
$(function () {
  $(".trusted__inner-slider").slick({
    infinite: false,
    slidesToShow: 3.3,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    speed: 600,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 930,
        settings: {
          slidesToShow: 2.5,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 750,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 1.1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
$(function () {
  $(".ignite__inner-slider").slick({
    infinite: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    speed: 600,
    responsive: [
      {
        breakpoint: 930,
        settings: {
          slidesToShow: 2.5,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 750,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 1.1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
// sliders end

// introRate start
const introSec = document.getElementById("introSec");
if (introSec) {
  const dropdownItems = document.querySelectorAll(".introRent__item");
  const checkbox = document.querySelector(
    '.introRent__check input[type="checkbox"]'
  );
  const firstItem = document.querySelector(".introRent__item.big");
  const secondItem = document.querySelector(".introRent__item.sm");
  const firstItemText = firstItem.querySelector("p");

  let firstLocationSelected = false;
  let secondLocationSelected = false;
  let isCheckboxChecked = checkbox.checked;

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".introRent__item")) {
      document.querySelectorAll(".introRent__drop").forEach((drop) => {
        drop.classList.remove("active");
      });
    }
  });

  dropdownItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      if (e.target.tagName === "INPUT" && e.target.type === "checkbox") return;

      const drop = this.querySelector(".introRent__drop");
      if (drop) {
        document.querySelectorAll(".introRent__drop").forEach((d) => {
          if (d !== drop) d.classList.remove("active");
        });
        drop.classList.toggle("active");
      }
    });
  });

  checkbox.addEventListener("change", function () {
    isCheckboxChecked = this.checked;
    if (this.checked) {
      firstItem.classList.add("big");
      secondItem.classList.add("sm");
      firstItemText.textContent = "Search airport, station or postcode";
      secondLocationSelected = true;
    } else {
      firstItem.classList.remove("big");
      secondItem.classList.remove("sm");
      firstItemText.textContent = "Delivery location";
      secondLocationSelected = false;
    }
    firstLocationSelected = false;
  });

  const firstLocationList = firstItem.querySelector(".introRent__list");
  if (firstLocationList) {
    firstLocationList.querySelectorAll("li").forEach((item) => {
      item.addEventListener("click", function (e) {
        e.stopPropagation();
        const locationName = this.querySelector("p").textContent;
        firstItem.querySelector("p").textContent = locationName;
        this.closest(".introRent__drop").classList.remove("active");

        firstLocationSelected = true;

        if (!isCheckboxChecked) {
          setTimeout(() => {
            secondItem.click();
          }, 300);
        } else {
          setTimeout(() => {
            const checkinInput = document.getElementById("checkin");
            if (checkinInput) {
              checkinInput.focus();
              $(checkinInput).click();
            }
          }, 300);
        }
      });
    });
  }

  const secondLocationList = secondItem.querySelector(".introRent__list");
  if (secondLocationList) {
    secondLocationList.querySelectorAll("li").forEach((item) => {
      item.addEventListener("click", function (e) {
        e.stopPropagation();
        const locationName = this.querySelector("p").textContent;
        secondItem.querySelector("p").textContent = locationName;
        this.closest(".introRent__drop").classList.remove("active");

        secondLocationSelected = true;

        setTimeout(() => {
          const checkinInput = document.getElementById("checkin");
          if (checkinInput) {
            checkinInput.focus();
            $(checkinInput).click();
          }
        }, 300);
      });
    });
  }

  $(document).ready(function () {
    const pickerConfig = {
      autoApply: true,
      autoUpdateInput: false,
      timePicker: true,
      timePicker24Hour: true,
      timePickerIncrement: 30,
      showDropdowns: true,
      opens: "right",
      drops: "down",
      linkedCalendars: false,
      locale: {
        format: "YYYY-MM-DD HH:mm",
      },
    };

    $("#checkin").daterangepicker(pickerConfig, function (start, end) {
      $("#checkin").val(start.format("YYYY-MM-DD HH:mm"));
      $("#checkout").val(end.format("YYYY-MM-DD HH:mm"));
    });

    // Open same picker from checkout
    $("#checkout").on("click focus", function () {
      $("#checkin").trigger("click");
    });

    $("#checkin, #checkout").attr("readonly", true);

    function styleDatepicker() {
      $(".daterangepicker").addClass("custom-datepicker").css({
        "border-radius": "8px",
        "box-shadow": "0 2px 10px rgba(0,0,0,0.1)",
        "font-family": "inherit",
      });
    }

    $("#checkin").on("show.daterangepicker", function () {
      setTimeout(styleDatepicker, 10);
    });
  });
}
// introRate end

// input label start
const floatInputs = document.querySelectorAll(".input input, .input textarea");

floatInputs.forEach((input) => {
  const label = input.parentElement.querySelector("label");

  toggleLabel(input, label);

  input.addEventListener("input", () => toggleLabel(input, label));
  input.addEventListener("blur", () => toggleLabel(input, label));
});

function toggleLabel(input, label) {
  if (input.value.trim().length !== 0) {
    label.classList.add("top");
  } else {
    label.classList.remove("top");
  }
}
// input label end

// showMore start
const showMoreBtns = document.querySelectorAll(".showMoreBtn");
showMoreBtns.forEach((showMoreBtn) => {
  showMoreBtn.onclick = () => {
    const parentElement = showMoreBtn.parentElement.parentElement;
    const showMore = parentElement.querySelector(".showMore");
    const buttonText = showMoreBtn.querySelector("b");

    showMore.classList.toggle("active");
    showMoreBtn.classList.toggle("active");
    if (showMoreBtn.classList.contains("active")) {
      buttonText.innerText = "See Less";
    } else {
      buttonText.innerText = "See More";
    }
  };
});
// showMore end

// sticky banner start
const bookingModel = document.getElementById("bookingModel");
const footer = document.getElementById("footer");

if (bookingModel && footer) {
  window.addEventListener("scroll", () => {
    const footerTop = footer.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (footerTop <= windowHeight) {
      bookingModel.classList.add("active");
    } else {
      bookingModel.classList.remove("active");
    }
  });
}
// sticky banner end

// custom select start
document.querySelectorAll(".select").forEach((select) => {
  const selected = select.querySelector(".select__selected");
  const options = select.querySelector(".select__options");
  const text = selected.querySelector("p");

  selected.addEventListener("click", (e) => {
    e.stopPropagation();

    document.querySelectorAll(".select__options.active").forEach((el) => {
      if (el !== options) el.classList.remove("active");
    });
    document.querySelectorAll(".select__selected.active").forEach((el) => {
      if (el !== selected) el.classList.remove("active");
    });

    selected.classList.toggle("active");
    options.classList.toggle("active");
  });

  options.querySelectorAll("li").forEach((option) => {
    option.addEventListener("click", () => {
      text.textContent = option.textContent;
      selected.classList.remove("active");
      options.classList.remove("active");
    });
  });
});

document.addEventListener("click", () => {
  document
    .querySelectorAll(".select__selected.active")
    .forEach((el) => el.classList.remove("active"));
  document
    .querySelectorAll(".select__options.active")
    .forEach((el) => el.classList.remove("active"));
});
// custom select end

// faq start
document.querySelectorAll(".faqContent").forEach((content) => {
  const items = content.querySelectorAll(".faqItem");

  items.forEach((item) => {
    const head = item.querySelector(".faqItem__head");

    head.addEventListener("click", () => {
      items.forEach((i) => {
        if (i !== item) i.classList.remove("active");
      });

      item.classList.toggle("active");
    });
  });
});

// faq end

// checkout start
const checkout = document.getElementById("checkout");
if (checkout) {
  const steps = document.querySelectorAll(".checkoutStep");
  const indicators = document.querySelectorAll(".header__inner-steps span");
  const backButton = document.querySelector(".header__inner-back");
  let currentStep = 0;

  function updateSteps() {
    steps.forEach((step, i) => {
      step.classList.toggle("active", i === currentStep);
    });

    indicators.forEach((dot, i) => {
      dot.classList.toggle("active", i <= currentStep);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  updateSteps();

  if (backButton) {
    backButton.addEventListener("click", (e) => {
      if (currentStep > 0) {
        e.preventDefault();
        currentStep--;
        updateSteps();
      }
    });
  }

  steps.forEach((step, index) => {
    const btn = step.querySelector(".checkoutStep__foot button");
    if (!btn) return;

    btn.addEventListener("click", () => {
      if (index < steps.length - 1) {
        currentStep++;
        updateSteps();
      }
    });
  });
}
// checkout end
