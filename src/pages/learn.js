// PAGE 3. AI 단계학습 — 목록
// 단계 목록 + 상태 Tag + 내 진행률 표시
import "../common.js";
import { getProgress, countDone } from "../utils/progress.js";

function updateLearnProgress() {
  const progress = getProgress();
  const { done, total } = countDone();
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  const stepItems = document.querySelectorAll("#step-list .step-item");

  // 다음에 학습할 단계 = 아직 완료하지 않은 첫 번째 단계 (모두 완료했으면 null)
  let nextStep = null;
  for (let i = 1; i <= total; i++) {
    if (progress[i] !== "done") {
      nextStep = i;
      break;
    }
  }

  // 우측 진행률 카드 업데이트
  const bar = document.getElementById("progress-bar");
  const fill = document.getElementById("progress-fill");
  const countText = document.getElementById("progress-count");
  const actionBtn = document.getElementById("progress-btn");

  if (bar && fill && countText && actionBtn) {
    bar.setAttribute("aria-valuenow", String(percent));
    fill.style.width = `${percent}%`;
    countText.textContent = `${done} / ${total} 완료`;

    if (done === 0 && !Object.values(progress).includes("doing")) {
      actionBtn.textContent = "학습 시작하기";
      actionBtn.href = "./step1.html";
    } else if (done === total) {
      actionBtn.textContent = "처음부터 다시 보기";
      actionBtn.href = "./step1.html";
    } else {
      actionBtn.textContent = "이어서 학습하기";
      actionBtn.href = `./step${nextStep}.html`;
    }
  }

  // 좌측 Step 1~5 카드 상태 반영
  document.querySelectorAll("#step-list .step-item").forEach((item) => {
    const stepNum = Number(item.dataset.step);
    const tag = item.querySelector(".tag");
    const btn = item.querySelector(".btn");

    // 상태 정하기: 완료 → done / (하나라도 완료했고) 다음 차례 → doing / 나머지 → before
    let status = "before";
    if (progress[stepNum] === "done") status = "done";
    else if (done > 0 && stepNum === nextStep) status = "doing";

    // 이전 상태 클래스 지우기
    item.classList.remove("step-item--done", "step-item--current");
    tag.classList.remove("tag--done", "tag--doing", "tag--before");
    btn.classList.remove("btn--primary", "btn--outline");

    if (status === "done") {
      item.classList.add("step-item--done");
      tag.classList.add("tag--done");
      tag.textContent = "학습 완료";
      btn.classList.add("btn--outline");
      btn.textContent = "다시 보기 →";
    } else if (status === "doing") {
      item.classList.add("step-item--current");
      tag.classList.add("tag--doing");
      tag.textContent = "진행 중";
      btn.classList.add("btn--primary");
      btn.textContent = "이어서 학습하기 →";
    } else {
      tag.classList.add("tag--before");
      tag.textContent = "학습 전";
      btn.classList.add("btn--outline");
      btn.textContent = "학습하기 →";
    }
  });
}

updateLearnProgress();

// 뒤로가기·앞으로가기로 돌아왔을 때 다시 그리기
// (브라우저가 이전 화면을 저장해 뒀다가 그대로 보여주면(bfcache) 위 코드가 다시 실행되지 않음)
window.addEventListener("pageshow", (event) => {
  if (event.persisted) updateLearnProgress();
});
