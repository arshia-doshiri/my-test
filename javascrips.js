// "use stric";

// data
const cards = document.querySelectorAll(".card");
const telegram_image = document.querySelector(".telegram-chose");
const asid_telegram = document.querySelector(".aside-telegram");
const aside_email = document.querySelector(".aside-email");
const gmail_chose = document.querySelector(".gmail-chose");
const text_te_em = document.querySelectorAll(".text-te-em");
const nav = document.querySelector(".nav");
const under_line = document.querySelector(".under-line");
const section_1 = document.querySelector("#section-1");
const header = document.querySelector(".header");
const header_top_position = header.getBoundingClientRect().top;
const sectionAll = document.querySelectorAll("section");
const up_header = document.querySelector(".up-header");
const about = document.querySelector("#about");
///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////

////////boutom - back--to--Top//////////////////////
const backFunction = function (entries) {
  const [entry] = entries;
  if (!entry.isIntersecting) {
    up_header.classList.remove("hidden");
  } else {
    // up_header.classList.add("hidden");
  }
};
//..start-metod
const back_to_topObserve = new IntersectionObserver(backFunction, {
  root: null,
  threshold: 0.1,
  rootMargin: `200px`,
});
//..Active_metod
back_to_topObserve.observe(header);

up_header.addEventListener("click", function (e) {
  about.scrollIntoView({ behavior: "smooth" });
});
///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////

////////hover-header-//////////////////////

{
  const handlHover = function (e, opacity) {
    if (e.target.classList.contains("nav-link")) {
      //..Value
      const link = e.target;
      const sibiling = link.closest(".nav").querySelectorAll(".nav-link");
      const logo = link.closest(".header").querySelector(".logo");

      //..start
      sibiling.forEach((el) => {
        if (el !== link) {
          el.style.opacity = opacity;
          logo.style.opacity = opacity;
        }
      });
    }
  };
  //..Active value when hover

  nav.addEventListener("mouseover", (e) => handlHover(e, 0.5));
  nav.addEventListener("mouseout", (e) => handlHover(e, 1));
}
///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////

////////smooth-go-sections//////////////////////
{
  nav.addEventListener("click", function (e) {
    e.preventDefault();

    if (e.target.classList.contains("nav-link")) {
      const id = e.target.getAttribute("href");

      document.querySelector(id).scrollIntoView({ behavior: "smooth" });
    }
  });
}
///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////

////////smooth-scrol for main text -//////////////////////
{
  under_line.addEventListener("click", function (e) {
    section_1.scrollIntoView({ behavior: "smooth" });
  });
}
///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////

////////header-fixy //////////////////////
{
  const point_scroll_nav = section_1.getBoundingClientRect();
  window.addEventListener("scroll", function () {
    if (window.scrollY > point_scroll_nav.top) {
      header.classList.add("fixed");
    } else header.classList.remove("fixed");
  });
}

///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////

/////////////card-choese-telegram or email//////////////////////////
{
  ///telegram
  asid_telegram.addEventListener("click", function (e) {
    //..remove active gmail
    gmail_chose.classList.add("hidden");
    text_te_em.forEach((mov) => mov.classList.remove("hidden"));

    //..add active hover
    asid_telegram.classList.toggle("aside-telegram-hover");

    //..remove active hover
    aside_email.classList.remove("aside-email-hover");

    //..active relegram
    telegram_image.classList.toggle("hidden");
  });

  // email
  aside_email.addEventListener("click", function (e) {
    //..remove active telegram
    telegram_image.classList.add("hidden");

    //..add active hover
    aside_email.classList.toggle("aside-email-hover");

    //..remove active hover
    asid_telegram.classList.remove("aside-telegram-hover");

    //..first delet text
    text_te_em.forEach((mov) => mov.classList.toggle("hidden"));
    //..second active gmail
    gmail_chose.classList.toggle("hidden");
  });
}
///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////

cards.forEach((card) => card.classList.add("show"));

///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////

/////////////content fade//////////////////////////
{
  const revalsection = function (entries, observer) {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.remove("cc");
      observer.unobserve(entry.target);
    });
  };
  //..start metod
  const sectionObserver = new IntersectionObserver(revalsection, {
    root: null,
    threshold: 0.2,
  });

  // ..active metod
  sectionAll.forEach((e) => {
    sectionObserver.observe(e);
    e.classList.add("cc");
  });
}
//////////////////////////////////////////////
