document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".heading-title");
  const headerHeight = header ? header.offsetHeight : 0;
  const sections = Array.from(document.querySelectorAll("#desc, #prq,#depannage,#articles")); 
  const navLinks = Array.from(document.querySelectorAll(".sum-link"));
  const underLineLinks = navLinks.map(link => link.nextElementSibling); 

  // ---------- Reveal animation observer ----------
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      } else {
        entry.target.classList.remove("visible");
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: `-${headerHeight + 8}px 0px -8% 0px`
  });

  sections.forEach(s => revealObserver.observe(s));

  // ---------- Nav highlight observer ----------
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link, i) => {
          const isActive = link.getAttribute("href") === "#" + id;
          link.classList.toggle("active", isActive);
          underLineLinks[i].classList.toggle("active", isActive);
        });
      }
    });
  }, {
    threshold: 0.5,
    rootMargin: `-${headerHeight}px 0px -${Math.round(window.innerHeight * 0.4)}px 0px`
  });

  sections.forEach(s => navObserver.observe(s));

  // ---------- Smooth clicking on nav links ----------
  navLinks.forEach((link, i) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      const top = Math.round(target.getBoundingClientRect().top + window.scrollY - headerHeight - 18);
      window.scrollTo({ top, behavior: "smooth" });

      navLinks.forEach((l, j) => {
        const active = l === link;
        l.classList.toggle("active", active);
        underLineLinks[j].classList.toggle("active", active);
      });
    });
  });

  function updateActiveLink() {
  let best = { index: 0, area: 0 };

  sections.forEach((s, i) => {
    const rect = s.getBoundingClientRect();
    const overlap = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top + headerHeight, 0));
    if (overlap > best.area) best = { index: i, area: overlap };
  });

  navLinks.forEach((link, i) => {
    const active = i === best.index;
    link.classList.toggle("active", active);
    underLineLinks[i].classList.toggle("active", active);
  });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();

  // ---------- One-time initial state ----------
  function setInitialState() {
    sections.forEach(s => {
      const rect = s.getBoundingClientRect();
      const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top + headerHeight, 0);
      if (visibleHeight > Math.max(30, rect.height * 0.12)) {
        s.classList.add("visible");
      } else {
        s.classList.remove("visible");
      }
    });

    let best = { id: null, index: 0, area: 0 };
    sections.forEach((s, i) => {
      const rect = s.getBoundingClientRect();
      const top = rect.top + headerHeight;
      const bottom = rect.bottom;
      const overlap = Math.max(0, Math.min(bottom, window.innerHeight) - Math.max(top, 0));
      if (overlap > best.area) best = { id: s.id, index: i, area: overlap };
    });

    if (best.id) {
      navLinks.forEach((link, i) => {
        const active = i === best.index;
        link.classList.toggle("active", active);
        underLineLinks[i].classList.toggle("active", active);
      });
    } else if (navLinks[0]) {
      navLinks.forEach((link, i) => {
        const active = i === 0;
        link.classList.toggle("active", active);
        underLineLinks[i].classList.toggle("active", active);
      });
    }
  }

  setInitialState();
  setTimeout(setInitialState, 200);

  // ---------- Responsive resize ----------
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const newHeaderHeight = header ? header.offsetHeight : 0;
      if (newHeaderHeight !== headerHeight) {
        window.location.reload();
      } else {
        setInitialState();
      }
    }, 120);
  });

  window.requestAnimationFrame(() => {
    revealObserver.takeRecords();
    navObserver.takeRecords();
  });
});
/*----- links -----*/
function toggleSubmenu(el){
  const submenu = el.nextElementSibling;
  const arrowImg = el.querySelector('.arrow-icon');

  submenu.classList.toggle('open');
  arrowImg.classList.toggle('rotate');
}

/*mobile sideBar version */

const sidebar = document.querySelector('.left-sidebar');

const openBtn = document.getElementById('openSidebarBtn');
const closeBtn = document.getElementById('closeSidebarBtn');

openBtn.onclick = () => {
   sidebar.classList.add('open');

   openBtn.style.display = 'none';
   closeBtn.style.display = 'block';
}

closeBtn.onclick = () => {
   sidebar.classList.remove('open');

   openBtn.style.display = 'block';
   closeBtn.style.display = 'none';
}

