// PAGE 3-1 ~ 3-5. Step 상세 공통 스크립트
import tocbot from "tocbot";
import "../common.js";
import { getProgress, setStepStatus } from "../utils/progress.js";

const header = document.getElementById("header");
if (header) {
  // 좁은 화면에서는 메뉴가 줄바꿈되어 헤더 높이가 달라질 수 있어요.
  const updateHeaderHeight = () => {
    document.documentElement.style.setProperty("--step-header-height", `${header.offsetHeight}px`);
  };

  updateHeaderHeight();
  new ResizeObserver(updateHeaderHeight).observe(header);
}

if (document.querySelector(".step-toc__list")) {
  tocbot.init({
    tocSelector: ".step-toc__list",
    contentSelector: "#main",
    headingSelector: "section > h2",
    headingsOffset: 120,
    orderedList: false,
    scrollSmooth: false,
  });
}

const completeButton = document.querySelector("[data-complete-step]");

if (completeButton) {
  const step = completeButton.dataset.completeStep;

  function showCompleted() {
    completeButton.classList.replace("btn--primary", "btn--outline");
    completeButton.textContent = "✓ 학습 완료";
    completeButton.disabled = true;
  }

  if (getProgress()[step] === "done") {
    showCompleted();
  }

  completeButton.addEventListener("click", () => {
    setStepStatus(step, "done");
    showCompleted();
  });
}
