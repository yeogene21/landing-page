import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      {/* 히어로 섹션 */}
      <section className="flex min-h-screen w-full flex-col items-center justify-center px-6 py-20 text-center">
        <div className="max-w-3xl space-y-8">
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-black dark:text-zinc-50 sm:text-6xl">
            AI와 대화하듯<br />내 아이디어를 만들어보세요
          </h1>
          <p className="text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
            문법 외우지 않고, 이론 공부하지 않고<br />
            그냥 만들고 싶은 걸 만드는 바이브 코딩
          </p>
          
          <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:justify-center">
            <div className="rounded-lg bg-zinc-100 p-4 text-left dark:bg-zinc-900">
              <p className="font-semibold text-black dark:text-zinc-50">의도부터 시작</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">"이런 걸 만들고 싶어"로 시작합니다</p>
            </div>
            <div className="rounded-lg bg-zinc-100 p-4 text-left dark:bg-zinc-900">
              <p className="font-semibold text-black dark:text-zinc-50">AI와 함께 만들기</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">대화하듯 코드를 만들어갑니다</p>
            </div>
            <div className="rounded-lg bg-zinc-100 p-4 text-left dark:bg-zinc-900">
              <p className="font-semibold text-black dark:text-zinc-50">바로 수정하고 완성</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">결과를 보며 원하는 대로 고칩니다</p>
            </div>
          </div>

          <div className="pt-8">
            <a
              href="#apply"
              className="inline-block rounded-full bg-black px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              이메일로 사전 신청하기
            </a>
          </div>
        </div>
      </section>

      {/* 문제 공감 섹션 */}
      <section className="w-full bg-white px-6 py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <h2 className="text-3xl font-bold text-black dark:text-zinc-50">
            코딩이 어려웠던 이유
          </h2>
          <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            문법을 외워야 하고, 에러 메시지가 무섭고,<br />
            뭘 만들어야 할지도 모르겠고,<br />
            시작하기 전부터 막막했죠?
          </p>
          <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            바이브 코딩은 다릅니다.<br />
            만들고 싶은 게 있으면 그걸 만드는 것부터 시작합니다.
          </p>
        </div>
      </section>

      {/* 바이브 코딩 설명 */}
      <section className="w-full bg-zinc-50 px-6 py-20 dark:bg-black">
        <div className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50">
            바이브 코딩이란?
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            <p>
              바이브 코딩은 AI와 대화하듯 코딩하는 방식입니다. 복잡한 문법을 먼저 외우지 않고, 만들고 싶은 것의 의도를 AI에게 말하면 코드가 만들어집니다.
            </p>
            <p>
              결과물을 보면서 "이 부분은 이렇게 바꾸고 싶어"라고 말하면, AI가 그에 맞게 수정해줍니다. 이론보다는 실제로 만드는 과정을 통해 자연스럽게 익히는 방식입니다.
            </p>
            <p>
              어렵게 느껴졌던 코딩이, 이제는 아이디어를 실현하는 도구가 됩니다.
            </p>
          </div>
        </div>
      </section>

      {/* 배우는 내용 */}
      <section className="w-full bg-white px-6 py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-3xl space-y-8">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50">
            이렇게 만들어봅니다
          </h2>
          <ul className="space-y-4 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            <li className="flex items-start gap-3">
              <span className="mt-1 text-2xl">•</span>
              <span>AI와 대화하며 웹사이트나 앱의 기본 구조 만들기</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-2xl">•</span>
              <span>만든 결과물을 직접 확인하고 수정해보기</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-2xl">•</span>
              <span>원하는 기능을 추가하거나 디자인을 바꿔보기</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-2xl">•</span>
              <span>실제로 작동하는 나만의 프로젝트 완성하기</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 추천 대상 */}
      <section className="w-full bg-zinc-50 px-6 py-20 dark:bg-black">
        <div className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50">
            이런 분께 추천합니다
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-white p-6 dark:bg-zinc-900">
              <p className="font-semibold text-black dark:text-zinc-50">기획자, 디자이너, 마케터</p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">아이디어를 직접 구현해보고 싶은 분</p>
            </div>
            <div className="rounded-lg bg-white p-6 dark:bg-zinc-900">
              <p className="font-semibold text-black dark:text-zinc-50">1인 창업가</p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">프로토타입을 빠르게 만들어보고 싶은 분</p>
            </div>
            <div className="rounded-lg bg-white p-6 dark:bg-zinc-900">
              <p className="font-semibold text-black dark:text-zinc-50">비전공자</p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">코딩 경험이 전혀 없지만 도전해보고 싶은 분</p>
            </div>
            <div className="rounded-lg bg-white p-6 dark:bg-zinc-900">
              <p className="font-semibold text-black dark:text-zinc-50">만들고 싶은 게 있는 분</p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">"일단 만들어보고 싶다"는 마음이 있는 분</p>
            </div>
          </div>
        </div>
      </section>

      {/* 결과물 예시 */}
      <section className="w-full bg-white px-6 py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50">
            이런 것들을 만들어볼 수 있습니다
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
              <p className="font-medium text-black dark:text-zinc-50">랜딩페이지</p>
            </div>
            <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
              <p className="font-medium text-black dark:text-zinc-50">포트폴리오 사이트</p>
            </div>
            <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
              <p className="font-medium text-black dark:text-zinc-50">간단한 웹앱</p>
            </div>
            <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
              <p className="font-medium text-black dark:text-zinc-50">브랜드 소개 페이지</p>
            </div>
            <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
              <p className="font-medium text-black dark:text-zinc-50">프로젝트 데모</p>
            </div>
            <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
              <p className="font-medium text-black dark:text-zinc-50">아이디어 프로토타입</p>
            </div>
          </div>
          <p className="pt-4 text-center text-sm text-zinc-500 dark:text-zinc-500">
            * 개인의 목표와 진행 속도에 따라 결과물은 달라질 수 있습니다
          </p>
        </div>
      </section>

      {/* 후기 섹션 */}
      <section className="w-full bg-zinc-50 px-6 py-20 dark:bg-black">
        <div className="mx-auto max-w-3xl space-y-8">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50">
            참여자들의 이야기
          </h2>
          <div className="space-y-6">
            <div className="rounded-lg bg-white p-6 dark:bg-zinc-900">
              <p className="mb-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
                "코딩이 이렇게 쉬울 수 있다고 생각 못 했어요. AI에게 '이런 걸 만들고 싶어'라고 말하면 진짜 만들어지더라고요. 처음 만든 랜딩페이지가 실제로 작동하는 걸 보니까 신기했습니다."
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-500">- 기획자, 30대</p>
            </div>
            <div className="rounded-lg bg-white p-6 dark:bg-zinc-900">
              <p className="mb-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
                "이론 공부는 정말 싫었는데, 여기서는 그냥 만들면서 배우니까 부담이 없었어요. 에러가 나도 AI가 바로 설명해주고 고쳐주니까 두렵지 않았습니다."
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-500">- 디자이너, 20대 후반</p>
            </div>
            <div className="rounded-lg bg-white p-6 dark:bg-zinc-900">
              <p className="mb-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
                "1인 창업을 준비하면서 프로토타입을 만들어야 했는데, 개발자 없이도 제가 직접 만들 수 있게 되었어요. 생각보다 빠르게 결과물이 나왔습니다."
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-500">- 마케터, 30대 초반</p>
            </div>
          </div>
          <p className="pt-4 text-center text-xs text-zinc-400 dark:text-zinc-600">
            * 위 후기는 참고용 샘플입니다
          </p>
        </div>
      </section>

      {/* 운영 방식 */}
      <section className="w-full bg-white px-6 py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <h2 className="text-3xl font-bold text-black dark:text-zinc-50">
            운영 방식
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            <p>온라인으로 진행됩니다</p>
            <p>실습 중심으로, 직접 만들면서 배웁니다</p>
            <p>상세한 일정과 커리큘럼은 사전 신청자에게 추후 안내드립니다</p>
          </div>
        </div>
      </section>

      {/* 최종 CTA */}
      <section id="apply" className="w-full bg-zinc-900 px-6 py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-2xl space-y-8 text-center">
          <h2 className="text-3xl font-bold text-white dark:text-zinc-50">
            지금 이메일을 남겨주세요
          </h2>
          <p className="text-lg leading-relaxed text-zinc-300 dark:text-zinc-400">
            코딩이 어렵다고 생각했던 분들,<br />
            아이디어를 직접 만들어보고 싶었던 분들,<br />
            지금 이메일만 남기시면 시작할 준비가 되면 알려드립니다.
          </p>
          <p className="text-base text-zinc-400 dark:text-zinc-500">
            부담 없이 신청해주세요. 상세 안내는 추후 이메일로 보내드립니다.
          </p>
          
          <form className="flex flex-col gap-4 sm:flex-row">
            <input
              type="email"
              placeholder="이메일 주소를 입력해주세요"
              className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-4 text-white placeholder-zinc-400 focus:border-zinc-600 focus:outline-none dark:bg-zinc-900"
              required
            />
            <button
              type="submit"
              className="rounded-lg bg-white px-8 py-4 font-medium text-black transition-colors hover:bg-zinc-200 dark:bg-zinc-100 dark:hover:bg-zinc-300"
            >
              사전 신청하기
            </button>
          </form>
          
          <p className="pt-4 text-xs text-zinc-500 dark:text-zinc-600">
            이메일은 개인정보 보호를 위해 안전하게 관리됩니다
          </p>
        </div>
      </section>
    </div>
  );
}
