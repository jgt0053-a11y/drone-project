const menuButton = document.getElementById("menuButton");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

const menuItems = document.querySelectorAll(".menu-item");
const pageSections = document.querySelectorAll(".page-section");

const videoItems = document.querySelectorAll(".video-item");
const mainVideo = document.getElementById("mainVideo");
const videoSource = document.getElementById("videoSource");
const videoTitle = document.getElementById("videoTitle");
const videoDescription = document.getElementById(
  "videoDescription"
);

/**
 * 打开或关闭手机端菜单
 */
function toggleMenu() {
  sidebar.classList.toggle("open");
  overlay.classList.toggle("show");
}

/**
 * 关闭手机端菜单
 */
function closeMenu() {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
}

/**
 * 切换页面
 */
function showPage(pageId) {
  pageSections.forEach((section) => {
    section.classList.remove("active-section");
  });

  menuItems.forEach((item) => {
    item.classList.remove("active");
  });

  const targetSection = document.getElementById(pageId);

  if (targetSection) {
    targetSection.classList.add("active-section");
  }

  const targetMenuItem = document.querySelector(
    `[data-page="${pageId}"]`
  );

  if (targetMenuItem) {
    targetMenuItem.classList.add("active");
  }

  closeMenu();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/**
 * 手机端菜单按钮
 */
menuButton.addEventListener("click", toggleMenu);
overlay.addEventListener("click", closeMenu);

/**
 * 左侧菜单切换页面
 */
menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    const pageId = item.dataset.page;
    showPage(pageId);
  });
});

/**
 * 视频切换
 */
videoItems.forEach((item) => {
  item.addEventListener("click", () => {
    const videoPath = item.dataset.video;
    const posterPath = item.dataset.poster;
    const title = item.dataset.title;
    const description = item.dataset.description;

    videoItems.forEach((videoItem) => {
      videoItem.classList.remove("active-video");
    });

    item.classList.add("active-video");

    mainVideo.pause();

    videoSource.src = videoPath;
    mainVideo.poster = posterPath;

    videoTitle.textContent = title;
    videoDescription.textContent = description;

    mainVideo.load();

    mainVideo.play().catch(() => {
      console.log("浏览器阻止了自动播放，请手动点击播放。");
    });
  });
});

/**
 * 屏幕变宽时自动关闭移动菜单
 */
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    closeMenu();
  }
});