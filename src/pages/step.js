// PAGE 3-1 ~ 3-5. Step 상세 공통 스크립트
import tocbot from "tocbot";
import "../common.js";
import { getProgress, setStepStatus } from "../utils/progress.js";

const header = document.getElementById("header");
const toc = document.querySelector(".step-toc");
const tocList = toc?.querySelector(".step-toc__list");
const mobileToc = window.matchMedia("(width < 960px)");

if (header) {
  // 좁은 화면에서는 메뉴가 줄바꿈되어 헤더 높이가 달라질 수 있어요.
  const updateHeaderHeight = () => {
    document.documentElement.style.setProperty("--step-header-height", `${header.offsetHeight}px`);
  };

  updateHeaderHeight();
  new ResizeObserver(updateHeaderHeight).observe(header);
}

if (tocList) {
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "step-toc__toggle";
  toggle.setAttribute("aria-expanded", "false");
  tocList.id = "step-toc-list";
  toggle.setAttribute("aria-controls", tocList.id);
  toc.prepend(toggle);

  const backdrop = document.createElement("div");
  backdrop.className = "step-toc__backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  toc.insertBefore(backdrop, tocList);
  toc.classList.add("step-toc--ready");

  const options = {
    tocSelector: ".step-toc__list",
    contentSelector: "#main",
    headingSelector: "section > h2",
    headingsOffset: 120,
    orderedList: false,
    scrollSmooth: false,
  };
  tocbot.init(options);

  const syncCurrent = () => {
    const active = tocList.querySelector(".is-active-link");
    const current = active ?? tocList.querySelector(".toc-link");
    toggle.textContent = current?.textContent ?? "목차";
    toggle.setAttribute("aria-label", `목차 · ${toggle.textContent}`);
    tocList.querySelector("[aria-current]")?.removeAttribute("aria-current");
    current?.setAttribute("aria-current", "location");
  };
  new MutationObserver(syncCurrent).observe(tocList, {
    attributes: true,
    attributeFilter: ["class"],
    childList: true,
    subtree: true,
  });

  const setExpanded = (expanded) => {
    toggle.setAttribute("aria-expanded", String(expanded));
  };
  toggle.addEventListener("click", () => {
    setExpanded(toggle.getAttribute("aria-expanded") === "false");
  });
  backdrop.addEventListener("click", () => {
    setExpanded(false);
    toggle.focus();
  });
  tocList.addEventListener("click", (event) => {
    const link = event.target.closest(".toc-link");
    if (!mobileToc.matches || !link) return;

    setExpanded(false);
    const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || toggle.getAttribute("aria-expanded") !== "true") return;

    setExpanded(false);
    toggle.focus();
  });

  let headingsOffset = options.headingsOffset;
  const updateTocOffset = () => {
    const offset = mobileToc.matches
      ? (header?.offsetHeight ?? 0) + toggle.offsetHeight + 3
      : options.headingsOffset;
    if (headingsOffset === offset) return;

    headingsOffset = offset;
    tocbot.refresh({ ...options, headingsOffset });
  };

  mobileToc.addEventListener("change", () => {
    setExpanded(false);
    updateTocOffset();
  });
  const tocResizeObserver = new ResizeObserver(updateTocOffset);
  tocResizeObserver.observe(toggle);
  if (header) tocResizeObserver.observe(header);
  updateTocOffset();
  syncCurrent();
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
