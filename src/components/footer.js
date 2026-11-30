// 공통 컴포넌트: Footer
// - 링크 3개 + © 2026 GMA+
//   · 서비스 소개 / 이용 안내 → 팝업(<dialog>)으로 열림 (윤리 지침 다시보기 팝업과 같은 방식)
//   · 문의하기 → 메일 쓰기(mailto)
// - 팝업 스타일: styles/components/footer.css

const CONTACT_EMAIL = "leeyeahn5@ewha.ac.kr";

// 팝업 내용: "라벨 | 설명" 을 한 줄씩
const DIALOGS = {
  about: {
    title: "서비스 소개",
    rules: [
      { label: "AIMaster(GMA+)", text: "비전공 대학생도 쉽게 따라 할 수 있도록 AI의 개념부터 활용법까지 단계별로 안내하는 웹사이트예요." },
      { label: "AI 단계학습", text: "AI 기본 개념 이해, AI 사용 방법, 프롬프트 기초, AI 결과 검증 및 평가, AI 심화 기능 활용까지 5단계로 차근차근 배워요." },
      { label: "학업에 활용하기", text: "학술적 글쓰기, 수학 문제 풀이, 강의 분석 및 퀴즈 생성처럼 대학 생활에서 AI를 쓰는 방법과 예시 프롬프트를 확인해요." },
    ],
  },
  guide: {
    title: "이용 안내",
    rules: [
      { label: "처음이라면", text: "홈에서 ‘AI 단계학습’의 학습 시작하기를 눌러 보세요. 1단계부터 순서대로 학습하는 것을 권장하지만, 필요한 단계를 바로 고를 수도 있어요." },
      { label: "진행률 확인", text: "단계별 학습 목록에서 완료 표시와 내 진행률을 확인하고, 이어서 학습할 수 있어요." },
      { label: "예시 프롬프트", text: "‘학업에 활용하기’에서 필요한 상황을 고르고, 예시 프롬프트를 복사해 내 상황에 맞게 바꿔 사용해 보세요." },
      { label: "저장 방식", text: "학습 진행률은 지금 사용 중인 브라우저에만 저장돼요. 다른 기기나 브라우저에서는 이어지지 않고, 브라우저 데이터를 지우면 초기화돼요." },
      { label: "책임 있는 사용", text: "AI가 만든 결과물은 그대로 제출하지 말고, 내 관점과 표현으로 직접 검토해 주세요." },
    ],
  },
};

export function renderFooter(target = document.getElementById("footer")) {
  if (!target) return;
  target.className = "footer";
  target.innerHTML = `
    <nav class="footer__links">
      <a href="#" data-dialog="about">서비스 소개</a>
      <a href="#" data-dialog="guide">이용 안내</a>
      <a href="mailto:${CONTACT_EMAIL}">문의하기</a>
    </nav>
    <p class="footer__copy">© 2026 GMA+</p>`;

  target.querySelectorAll("[data-dialog]").forEach((link) => {
    const dialog = createDialog(DIALOGS[link.dataset.dialog]);
    link.addEventListener("click", (event) => {
      event.preventDefault();
      dialog.showModal();
    });
  });
}

// 팝업 만들기 (body 맨 끝에 붙여 둠)
function createDialog({ title, rules }) {
  const dialog = document.createElement("dialog");
  dialog.className = "footer-dialog";

  const heading = document.createElement("h2");
  heading.className = "footer-dialog__title";
  heading.textContent = title;

  const list = document.createElement("div");
  list.className = "footer-dialog__rules";
  rules.forEach(({ label, text }) => {
    const p = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = label;
    p.append(strong, ` | ${text}`);
    list.append(p);
  });

  const close = document.createElement("button");
  close.type = "button";
  close.className = "btn btn--primary footer-dialog__close";
  close.textContent = "닫기";
  close.addEventListener("click", () => dialog.close());

  // 어두운 뒷배경을 누르면 닫기 (Esc 키로 닫기는 <dialog> 기본 기능)
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.append(heading, list, close);
  document.body.append(dialog);
  return dialog;
}
