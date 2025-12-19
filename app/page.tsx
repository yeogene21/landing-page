"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

function FadeInSection({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform-gpu transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {children}
    </div>
  );
}

// 숫자 카운트업 컴포넌트
function CountUpNumber({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    const duration = 800;
    const steps = 30;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [hasStarted, target]);

  return <span ref={ref}>{count}</span>;
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans dark:bg-black">
      {/* 히어로 섹션 */}
      <FadeInSection>
        <section
          className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-20"
          style={{
            backgroundImage: "url('/hero.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 animate-gradient bg-gradient-to-br from-white/25 via-white/30 to-white/25 bg-[length:200%_200%] dark:from-black/25 dark:via-black/30 dark:to-black/25" />
          <div className="relative w-full max-w-4xl space-y-12">
          {/* 카테고리 라벨 */}
          <div className="text-center">
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">바이브 코딩</span>
          </div>
          
          {/* 메인 헤드라인 */}
          <div className="space-y-6 text-center">
            <h1 className="text-5xl font-bold leading-tight tracking-tight text-black dark:text-zinc-50 sm:text-6xl lg:text-7xl">
              생각만 했었던 아이디어를<br />만들어보세요. 
          </h1>
            <p className="mx-auto max-w-2xl text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
              문법 외우지 않고, 이론 공부하지 않고, AI와 함께 시작해볼까요?
            </p>
          </div>
          
          {/* 핵심 포인트 - 2x2 그리드 */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="group rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 transition-transform duration-500 group-hover:rotate-12 dark:bg-blue-950">
                <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <p className="mb-2 text-lg font-semibold text-black dark:text-zinc-50">의도부터 시작</p>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">"이런 걸 만들고 싶어"로 시작합니다</p>
            </div>
            <div className="group rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800" style={{ animationDelay: '100ms' }}>
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-50 transition-transform duration-500 group-hover:rotate-12 dark:bg-green-950">
                <svg className="h-6 w-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <p className="mb-2 text-lg font-semibold text-black dark:text-zinc-50">AI와 함께 만들기</p>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">대화하듯 코드를 만들어갑니다</p>
            </div>
            <div className="group rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800 sm:col-span-2 lg:col-span-1" style={{ animationDelay: '200ms' }}>
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-purple-50 transition-transform duration-500 group-hover:rotate-12 dark:bg-purple-950">
                <svg className="h-6 w-6 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="mb-2 text-lg font-semibold text-black dark:text-zinc-50">바로 수정하고 완성</p>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">결과를 보며 원하는 대로 고칩니다</p>
            </div>
          </div>

          {/* CTA 버튼 */}
          <div className="flex justify-center pt-4">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 rounded-full bg-black px-8 py-4 text-base font-medium text-white transition-all hover:bg-zinc-800 hover:shadow-lg hover:scale-105 dark:bg-white dark:text-black dark:hover:bg-zinc-200 animate-pulse-subtle"
            >
              이메일로 사전 신청하기
              <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
          <style jsx>{`
            @keyframes gradient {
              0%, 100% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
            }
            .animate-gradient {
              animation: gradient 15s ease infinite;
            }
            @keyframes pulse-subtle {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.02); }
            }
            .animate-pulse-subtle {
              animation: pulse-subtle 3s ease-in-out infinite;
            }
          `}</style>
        </div>
        </section>
      </FadeInSection>

      {/* 문제 공감 섹션 */}
      <FadeInSection>
        <section className="w-full bg-zinc-50 px-6 py-24 dark:bg-zinc-950">
          <div className="mx-auto max-w-4xl space-y-8">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50 sm:text-4xl">
            코딩이 어려웠던 이유
          </h2>
          <div className="space-y-6 text-center">
            <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
              문법을 외워야 하고, 에러 메시지가 무섭고,뭘 만들어야 할지도 모르겠고,<br />
               시작하기 전부터 막막했죠?
            </p>
            <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
              <p className="text-lg font-medium leading-relaxed text-black dark:text-zinc-50">
                바이브 코딩은 다릅니다.<br />
                만들고 싶은 게 있으면 그걸 만드는 것부터 시작합니다.
              </p>
            </div>
          </div>
        </div>
        </section>
      </FadeInSection>

      {/* 바이브 코딩 설명 */}
      <FadeInSection>
        <section className="w-full bg-white px-6 py-24 dark:bg-black">
          <div className="mx-auto max-w-4xl space-y-8">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50 sm:text-4xl">
            바이브 코딩이란?
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-zinc-50 p-6 dark:bg-zinc-900">
              <p className="mb-3 text-lg font-semibold text-black dark:text-zinc-50">AI와 대화하듯</p>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                복잡한 문법을 먼저 외우지 않고, 만들고 싶은 것의 의도를 AI에게 말하면 코드가 만들어집니다.
              </p>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-6 dark:bg-zinc-900">
              <p className="mb-3 text-lg font-semibold text-black dark:text-zinc-50">결과를 보며 수정</p>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                "이 부분은 이렇게 바꾸고 싶어"라고 말하면, AI가 그에 맞게 수정해줍니다.
              </p>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-6 dark:bg-zinc-900">
              <p className="mb-3 text-lg font-semibold text-black dark:text-zinc-50">만들면서 배우기</p>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                이론보다는 실제로 만드는 과정을 통해 자연스럽게 익히는 방식입니다.
              </p>
            </div>
          </div>
        </div>
        </section>
      </FadeInSection>

      {/* 배우는 내용 */}
      <FadeInSection>
        <section className="w-full bg-zinc-50 px-6 py-24 dark:bg-zinc-950">
          <div className="mx-auto max-w-4xl space-y-8">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50 sm:text-4xl">
            이렇게 만들어봅니다
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-950">
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400"><CountUpNumber target={1} /></span>
              </div>
              <div>
                <p className="font-medium text-black dark:text-zinc-50">기본 구조 만들기</p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">AI와 대화하며 웹사이트나 앱의 기본 구조 만들기</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-950">
                <span className="text-sm font-bold text-green-600 dark:text-green-400"><CountUpNumber target={2} /></span>
              </div>
              <div>
                <p className="font-medium text-black dark:text-zinc-50">결과 확인하고 수정</p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">만든 결과물을 직접 확인하고 수정해보기</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-950">
                <span className="text-sm font-bold text-purple-600 dark:text-purple-400"><CountUpNumber target={3} /></span>
              </div>
              <div>
                <p className="font-medium text-black dark:text-zinc-50">기능 추가하기</p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">원하는 기능을 추가하거나 디자인을 바꿔보기</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-950">
                <span className="text-sm font-bold text-orange-600 dark:text-orange-400"><CountUpNumber target={4} /></span>
              </div>
              <div>
                <p className="font-medium text-black dark:text-zinc-50">프로젝트 완성</p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">실제로 작동하는 나만의 프로젝트 완성하기</p>
              </div>
            </div>
          </div>
        </div>
        </section>
      </FadeInSection>

      {/* 추천 대상 */}
      <FadeInSection>
        <section className="w-full bg-white px-6 py-24 dark:bg-black">
          <div className="mx-auto max-w-4xl space-y-8">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50 sm:text-4xl">
            이런 분께 추천합니다
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="group rounded-2xl bg-zinc-50 p-6 text-center shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 transition-transform duration-500 group-hover:scale-110 dark:bg-blue-950">
                <svg className="h-5 w-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <p className="mb-2 text-lg font-semibold text-black dark:text-zinc-50">기획자, 디자이너, 마케터</p>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">아이디어를 직접 구현해보고 싶은 분</p>
            </div>
            <div className="group rounded-2xl bg-zinc-50 p-6 text-center shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-green-100 transition-transform duration-500 group-hover:scale-110 dark:bg-green-950">
                <svg className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <p className="mb-2 text-lg font-semibold text-black dark:text-zinc-50">1인 창업가</p>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">프로토타입을 빠르게 만들어보고 싶은 분</p>
            </div>
            <div className="group rounded-2xl bg-zinc-50 p-6 text-center shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 transition-transform duration-500 group-hover:scale-110 dark:bg-purple-950">
                <svg className="h-5 w-5 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <p className="mb-2 text-lg font-semibold text-black dark:text-zinc-50">비전공자</p>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">코딩 경험이 전혀 없지만 도전해보고 싶은 분</p>
            </div>
            <div className="group rounded-2xl bg-zinc-50 p-6 text-center shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 transition-transform duration-500 group-hover:scale-110 dark:bg-orange-950">
                <svg className="h-5 w-5 text-orange-600 dark:text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <p className="mb-2 text-lg font-semibold text-black dark:text-zinc-50">만들고 싶은 게 있는 분</p>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">"일단 만들어보고 싶다"는 마음이 있는 분</p>
            </div>
          </div>
        </div>
        </section>
      </FadeInSection>

      {/* 결과물 예시 */}
      <FadeInSection>
        <section className="w-full bg-zinc-50 px-6 py-24 dark:bg-zinc-950">
          <div className="mx-auto max-w-4xl space-y-8">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50 sm:text-4xl">
            이런 것들을 만들어볼 수 있습니다
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mb-3 h-12 w-12 rounded-lg bg-blue-50 transition-transform duration-500 group-hover:scale-110 dark:bg-blue-950"></div>
              <p className="font-medium text-black dark:text-zinc-50">랜딩페이지</p>
            </div>
            <div className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mb-3 h-12 w-12 rounded-lg bg-green-50 transition-transform duration-500 group-hover:scale-110 dark:bg-green-950"></div>
              <p className="font-medium text-black dark:text-zinc-50">포트폴리오 사이트</p>
            </div>
            <div className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mb-3 h-12 w-12 rounded-lg bg-purple-50 transition-transform duration-500 group-hover:scale-110 dark:bg-purple-950"></div>
              <p className="font-medium text-black dark:text-zinc-50">간단한 웹앱</p>
            </div>
            <div className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mb-3 h-12 w-12 rounded-lg bg-orange-50 transition-transform duration-500 group-hover:scale-110 dark:bg-orange-950"></div>
              <p className="font-medium text-black dark:text-zinc-50">브랜드 소개 페이지</p>
            </div>
            <div className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mb-3 h-12 w-12 rounded-lg bg-pink-50 transition-transform duration-500 group-hover:scale-110 dark:bg-pink-950"></div>
              <p className="font-medium text-black dark:text-zinc-50">프로젝트 데모</p>
            </div>
            <div className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mb-3 h-12 w-12 rounded-lg bg-yellow-50 transition-transform duration-500 group-hover:scale-110 dark:bg-yellow-950"></div>
              <p className="font-medium text-black dark:text-zinc-50">아이디어 프로토타입</p>
            </div>
          </div>
          <p className="pt-4 text-center text-sm text-zinc-500 dark:text-zinc-500">
            * 개인의 목표와 진행 속도에 따라 결과물은 달라질 수 있습니다
          </p>
        </div>
        </section>
      </FadeInSection>

      {/* 후기 섹션 */}
      <FadeInSection>
        <section className="w-full bg-white px-6 py-24 dark:bg-black">
          <div className="mx-auto max-w-4xl space-y-8">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50 sm:text-4xl">
            참여자들의 이야기
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-zinc-50 p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mb-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-950"></div>
                <div>
                  <p className="text-sm font-medium text-black dark:text-zinc-50">기획자</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-500">30대</p>
                </div>
              </div>
              <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
                "코딩이 이렇게 쉬울 수 있다고 생각 못 했어요. AI에게 '이런 걸 만들고 싶어'라고 말하면 진짜 만들어지더라고요."
              </p>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mb-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-950"></div>
                <div>
                  <p className="text-sm font-medium text-black dark:text-zinc-50">디자이너</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-500">20대 후반</p>
                </div>
              </div>
              <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
                "이론 공부는 정말 싫었는데, 여기서는 그냥 만들면서 배우니까 부담이 없었어요."
              </p>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-6 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mb-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-purple-100 dark:bg-purple-950"></div>
                <div>
                  <p className="text-sm font-medium text-black dark:text-zinc-50">마케터</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-500">30대 초반</p>
                </div>
              </div>
              <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
                "1인 창업을 준비하면서 프로토타입을 만들어야 했는데, 개발자 없이도 제가 직접 만들 수 있게 되었어요."
              </p>
            </div>
          </div>
          <p className="pt-4 text-center text-xs text-zinc-400 dark:text-zinc-600">
            * 위 후기는 참고용 샘플입니다
          </p>
        </div>
        </section>
      </FadeInSection>

      {/* FAQ 섹션 */}
      <FadeInSection>
        <section className="w-full bg-zinc-50 px-6 py-24 dark:bg-zinc-950">
          <div className="mx-auto max-w-4xl space-y-8">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50 sm:text-4xl">
            자주 묻는 질문
          </h2>
          <div className="space-y-3">
            <details className="faq-item group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-left text-base font-medium text-black dark:text-zinc-50">
                  코딩을 한 번도 안 해봤는데, 따라갈 수 있을까요?
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-100 text-xs text-zinc-500 transition-transform duration-500 ease-in-out group-open:rotate-180 dark:bg-zinc-800">
                  ▼
                </span>
              </summary>
              <div className="faq-content overflow-hidden">
                <div className="mt-3 border-t border-zinc-100 pt-3 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
                  코드를 외우기보다, AI에게 말로 설명하고 결과를 보면서 수정하는 흐름으로 진행합니다.
                  처음 시작하는 분들도 차근차근 따라올 수 있도록 예시와 설명을 함께 제공합니다.
                </div>
              </div>
            </details>

            <details className="faq-item group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-left text-base font-medium text-black dark:text-zinc-50">
                  준비물이 따로 있나요?
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-100 text-xs text-zinc-500 transition-transform duration-500 ease-in-out group-open:rotate-180 dark:bg-zinc-800">
                  ▼
                </span>
              </summary>
              <div className="faq-content overflow-hidden">
                <div className="mt-3 border-t border-zinc-100 pt-3 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
                  인터넷이 되는 컴퓨터와 기본적인 브라우저만 있으면 됩니다.
                  사용할 도구와 환경 설정 방법은 사전 안내를 통해 자세히 알려드립니다.
                </div>
              </div>
            </details>

            <details className="faq-item group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-left text-base font-medium text-black dark:text-zinc-50">
                  수업은 어떤 방식으로 진행되나요?
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-100 text-xs text-zinc-500 transition-transform duration-500 ease-in-out group-open:rotate-180 dark:bg-zinc-800">
                  ▼
                </span>
              </summary>
              <div className="faq-content overflow-hidden">
                <div className="mt-3 border-t border-zinc-100 pt-3 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
                  온라인으로 실시간 혹은 녹화 콘텐츠를 통해 진행되며,
                  설명을 듣고 바로 따라 만들어보는 실습 중심 구조로 구성됩니다.
                </div>
              </div>
            </details>

            <details className="faq-item group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-left text-base font-medium text-black dark:text-zinc-50">
                  사전 신청을 하면 바로 신청이 확정되나요?
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-100 text-xs text-zinc-500 transition-transform duration-500 ease-in-out group-open:rotate-180 dark:bg-zinc-800">
                  ▼
                </span>
              </summary>
              <div className="faq-content overflow-hidden">
                <div className="mt-3 border-t border-zinc-100 pt-3 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
                  사전 신청은 관심을 표현하는 단계로, 정식 모집이 시작되면 이메일로 먼저 안내를 드립니다.
                  일정과 상세 내용을 확인하신 후에 최종 참여 여부를 결정하실 수 있습니다.
                </div>
              </div>
            </details>
          </div>
          <style jsx>{`
            .faq-item .faq-content {
              display: grid;
              grid-template-rows: 0fr;
              transition: grid-template-rows 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            }
            .faq-item[open] .faq-content {
              grid-template-rows: 1fr;
            }
            .faq-item .faq-content > div {
              overflow: hidden;
              opacity: 0;
              transform: translateY(-10px);
              transition: opacity 0.4s ease-out 0.1s, transform 0.4s ease-out 0.1s;
            }
            .faq-item[open] .faq-content > div {
              opacity: 1;
              transform: translateY(0);
            }
          `}</style>
        </div>
        </section>
      </FadeInSection>

      {/* 운영 방식 */}
      <FadeInSection>
        <section className="w-full bg-zinc-50 px-6 py-24 dark:bg-zinc-950">
          <div className="mx-auto max-w-4xl space-y-8">
          <h2 className="text-center text-3xl font-bold text-black dark:text-zinc-50 sm:text-4xl">
            운영 방식
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="group rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mb-4 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 transition-transform duration-500 group-hover:scale-110 dark:bg-blue-950">
                  <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <p className="font-semibold text-black dark:text-zinc-50">온라인 진행</p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">온라인으로 진행됩니다</p>
            </div>
            <div className="group rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mb-4 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 transition-transform duration-500 group-hover:scale-110 dark:bg-green-950">
                  <svg className="h-6 w-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
              </div>
              <p className="font-semibold text-black dark:text-zinc-50">실습 중심</p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">직접 만들면서 배웁니다</p>
            </div>
            <div className="group rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-zinc-800">
              <div className="mb-4 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 transition-transform duration-500 group-hover:scale-110 dark:bg-purple-950">
                  <svg className="h-6 w-6 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <p className="font-semibold text-black dark:text-zinc-50">추후 안내</p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">상세 일정은 추후 안내드립니다</p>
            </div>
          </div>
        </div>
        </section>
      </FadeInSection>


      {/* 최종 CTA */}
      <FadeInSection>
        <section id="apply" className="w-full bg-black px-6 py-24 dark:bg-zinc-950">
          <div className="mx-auto max-w-2xl space-y-8 text-center">
          <h2 className="text-3xl font-bold text-white dark:text-zinc-50 sm:text-4xl">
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
          
          <form className="mx-auto flex max-w-lg flex-col gap-4 sm:flex-row">
            <input
              type="email"
              placeholder="이메일 주소를 입력해주세요"
              className="flex-1 rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-4 text-white placeholder-zinc-500 focus:border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800"
              required
            />
            <button
              type="submit"
              className="animate-pulse-subtle rounded-xl bg-white px-8 py-4 font-medium text-black transition-all hover:scale-105 hover:bg-zinc-100 hover:shadow-lg dark:bg-zinc-100 dark:hover:bg-zinc-200"
            >
              사전 신청하기
            </button>
          </form>
          
          <p className="pt-4 text-xs text-zinc-500 dark:text-zinc-600">
            이메일은 개인정보 보호를 위해 안전하게 관리됩니다
          </p>
        </div>
        </section>
      </FadeInSection>
    </div>
  );
}
