/* main.js
 - 初始化 tsParticles（更细腻的视觉）
 - 平滑滚动、滚动 reveal（IntersectionObserver）
 - 数字计数动画（count-up）在可视时触发
 - 简历下载与表单提交模拟
*/

document.addEventListener("DOMContentLoaded", function () {
  // tsParticles 初始化（更柔和、分层感）
  if (window.tsParticles) {
    tsParticles.load("tsparticles", {
      fpsLimit: 60,
      background: { color: "transparent" },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "grab" },
          onClick: { enable: true, mode: "push" },
          resize: true
        },
        modes: {
          grab: { distance: 160, links: { opacity: 0.4 } },
          push: { quantity: 3 }
        }
      },
      particles: {
        number: { value: 50, density: { enable: true, area: 900 } },
        color: { value: ["#7c5cff", "#3ad6ff", "#8fffb0"] },
        shape: { type: "circle" },
        opacity: { value: 0.85, random: { enable: true, minimumValue: 0.28 } },
        size: { value: { min: 1, max: 4 } },
        links: { enable: true, distance: 140, color: "#7f8fa6", opacity: 0.12, width: 1 },
        move: {
          enable: true,
          speed: 0.9,
          direction: "none",
          outModes: { default: "out" },
          trail: { enable: false }
        }
      },
      detectRetina: true
    });
  }

  // Smooth theme toggle (示例，仅切换图标)
  const btnTheme = document.getElementById("btn-theme");
  let dark = true;
  btnTheme.addEventListener("click", () => {
    dark = !dark;
    btnTheme.innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    document.body.style.filter = dark ? "none" : "brightness(1.05) saturate(1.05)";
  });

  // 简历下载
  const btnResume = document.getElementById("btn-resume");
  btnResume.addEventListener("click", function () {
    const link = document.createElement("a");
    link.href = "resume.pdf"; // 替换为实际路径
    link.download = "牛渝文_简历.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  // 表单处理（示例）
  window.submitContact = function (e) {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) {
      alert("请完整填写表单。");
      return false;
    }
    alert("感谢你的消息，" + name + "！我会尽快回复。");
    form.reset();
    return false;
  };

  // Reveal on scroll + count-up
  const revealEls = document.querySelectorAll(".reveal");
  const nums = document.querySelectorAll(".num");

  const io = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        // count-up if contains numbers
        nums.forEach(n => {
          if (!n.dataset.animated && isElementInViewport(n)) {
            countUp(n, parseInt(n.dataset.target || 0, 10), 1200);
            n.dataset.animated = "true";
          }
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealEls.forEach(el => io.observe(el));

  // helper: check viewport
  function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < (window.innerHeight || document.documentElement.clientHeight);
  }

  // countUp
  function countUp(el, target, duration) {
    let start = 0;
    const stepTime = Math.max(Math.floor(duration / (target || 1)), 12);
    const startTime = Date.now();
    function update() {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(progress * (target - start) + start);
      el.textContent = value.toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(update);
  }
});