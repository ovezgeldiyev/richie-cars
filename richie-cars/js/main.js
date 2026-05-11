// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
const dropBtn = document.querySelectorAll(".dropBtn");
const dropEvent = document.querySelectorAll(".dropEvent");
const dropCloses = document.querySelectorAll(".dropClose");
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
  dropBtn.forEach((item) => {
    item.classList.remove("active");
  });
  dropEvent.forEach((item) => {
    item.classList.remove("active");
  });
};
window.onclick = function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
  }
};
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
window.onscroll = function () {
  changeLinkState();
  scrollFunc();
};
// scroll end
// sliders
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

document.addEventListener('DOMContentLoaded', function() {
  // Get all dropdown containers
  const dropdownItems = document.querySelectorAll('.introRent__item');
  const checkbox = document.querySelector('.introRent__check input[type="checkbox"]');
  const firstItem = document.querySelector('.introRent__item.big');
  const secondItem = document.querySelector('.introRent__item.sm');
  const firstItemText = firstItem.querySelector('p');
  
  // Close all dropdowns when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.introRent__item')) {
      document.querySelectorAll('.introRent__drop').forEach(drop => {
        drop.classList.remove('active');
      });
    }
  });
  
  // Toggle dropdowns when clicking items
  dropdownItems.forEach(item => {
    item.addEventListener('click', function(e) {
      // Don't interfere with checkbox clicks
      if (e.target.tagName === 'INPUT' && e.target.type === 'checkbox') return;
      
      const drop = this.querySelector('.introRent__drop');
      if (drop) {
        // Close all other dropdowns
        document.querySelectorAll('.introRent__drop').forEach(d => {
          if (d !== drop) d.classList.remove('active');
        });
        // Toggle current dropdown
        drop.classList.toggle('active');
      }
    });
  });
  
  // Handle checkbox change
  checkbox.addEventListener('change', function() {
    if (this.checked) {
      firstItem.classList.add('big');
      secondItem.classList.add('sm');
      firstItemText.textContent = 'Search airport, station or postcode';
    } else {
      firstItem.classList.remove('big');
      secondItem.classList.remove('sm');
      firstItemText.textContent = 'Delivery location';
    }
  });
  
  // Close dropdown when selecting a location
  document.querySelectorAll('.introRent__list li').forEach(item => {
    item.addEventListener('click', function(e) {
      e.stopPropagation();
      const locationName = this.querySelector('p').textContent;
      const container = this.closest('.introRent__item');
      container.querySelector('p').textContent = locationName;
      this.closest('.introRent__drop').classList.remove('active');
    });
  });
});