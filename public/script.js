// 首页专业技能循环打字效果
(function () {
  const el = document.getElementById("skill-rotator");
  if (!el) return;

  const skills = [
    "Data Analytics",
    "Full-Stack Development",
    "Network Security",
    "Intrusion Detection (NIDS)",
  ];

  let skillIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = skills[skillIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1200);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        skillIndex = (skillIndex + 1) % skills.length;
      }
    }

    const delay = deleting ? 60 : 90;
    setTimeout(tick, delay);
  }

  tick();
})();

// Resume tab 切换
(function () {
  const tabs = Array.from(document.querySelectorAll(".resume-tab"));
  const blocks = Array.from(document.querySelectorAll(".resume-block"));

  function activate(id) {
    tabs.forEach((tab) => {
      tab.classList.toggle("active", tab.getAttribute("data-target") === id);
    });
    blocks.forEach((block) => {
      block.classList.toggle("visible", block.getAttribute("data-id") === id);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.getAttribute("data-target");
      if (id) activate(id);
    });
  });
})();

// Project 页面分类筛选
(function () {
  const filterButtons = Array.from(
    document.querySelectorAll("[data-project-filter]")
  );
  const projectCards = Array.from(
    document.querySelectorAll("[data-project-category]")
  );
  if (!filterButtons.length || !projectCards.length) return;

  function applyFilter(category) {
    filterButtons.forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.getAttribute("data-project-filter") === category
      );
    });
    projectCards.forEach((card) => {
      const cardCategory = card.getAttribute("data-project-category");
      if (category === "全部" || cardCategory === category) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-project-filter");
      if (!category) return;
      applyFilter(category);
    });
  });

  applyFilter("全部");
})();

// Resume 页面导航切换
(function () {
  const navBtns = Array.from(document.querySelectorAll(".resume-nav-btn"));
  const sections = Array.from(document.querySelectorAll(".resume-section"));
  const scrollContainer = document.querySelector(".resume-nav-scroll");
  const arrowLeft = document.querySelector(".resume-nav-arrow.arrow-left");
  const arrowRight = document.querySelector(".resume-nav-arrow.arrow-right");
  if (!navBtns.length || !sections.length) return;

  function showSection(id) {
    navBtns.forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.getAttribute("data-resume-target") === id
      );
    });
    sections.forEach((sec) => {
      sec.classList.toggle("visible", sec.id === id);
    });
  }

  // 更新左右箭头的可用状态
  function updateArrows() {
    if (!scrollContainer || !arrowLeft || !arrowRight) return;
    const maxScroll =
      scrollContainer.scrollWidth - scrollContainer.clientWidth - 1;
    const atStart = scrollContainer.scrollLeft <= 0;
    const atEnd = scrollContainer.scrollLeft >= maxScroll;

    arrowLeft.classList.toggle("disabled", atStart);
    arrowLeft.disabled = atStart;
    arrowRight.classList.toggle("disabled", atEnd);
    arrowRight.disabled = atEnd;
  }

  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-resume-target");
      if (!id) return;
      showSection(id);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // 箭头点击时，滚动标签容器
  if (scrollContainer && arrowLeft && arrowRight) {
    const scrollAmount =
      (navBtns[0] && navBtns[0].offsetWidth + 16) || 160;

    arrowLeft.addEventListener("click", () => {
      if (arrowLeft.classList.contains("disabled")) return;
      scrollContainer.scrollBy({
        left: -scrollAmount,
        behavior: "smooth",
      });
    });

    arrowRight.addEventListener("click", () => {
      if (arrowRight.classList.contains("disabled")) return;
      scrollContainer.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    });

    // 支持滚轮横向滚动
    scrollContainer.addEventListener(
      "wheel",
      (event) => {
        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          event.preventDefault();
          scrollContainer.scrollBy({
            left: event.deltaY,
            behavior: "auto",
          });
        }
      },
      { passive: false }
    );

    scrollContainer.addEventListener("scroll", updateArrows);
    // 初始化箭头状态
    updateArrows();
  }

  // 默认展示 Full-Stack Engineer 简历
  showSection("fullstack");
})();

// Contact 页面表单提交提示
(function () {
  const form = document.getElementById("contact-form-full");
  const success = document.getElementById("contact-success");
  if (!form || !success) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    success.hidden = false;
    form.reset();
    setTimeout(() => {
      success.hidden = true;
    }, 3000);
  });
})();


