"use client";

import Image from 'next/image';
import YouTube, { YouTubePlayer } from 'react-youtube';
import { useEffect, useRef } from 'react';

const sparks = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${(index * 8) % 100}%`,
  delay: `${(index % 10) * 0.28}s`,
  duration: `${5 + (index % 4)}s`,
  size: `${8 + (index % 3) * 4}px`,
}));

const youtubeVideoId = 'wqdV1ybjzOE';

export default function Home() {
  const playerRef = useRef<YouTubePlayer | null>(null);
  const unlockedRef = useRef(false);

  useEffect(() => {
    document.title = 'สุขสันต์วันเกิด yakkinramen';
  }, []);

  useEffect(() => {
    const unlockAudio = () => {
      if (unlockedRef.current || !playerRef.current) return;
      unlockedRef.current = true;
      playerRef.current.unMute();
      playerRef.current.setVolume(55);
      playerRef.current.playVideo();
    };

    const events: Array<keyof DocumentEventMap> = ['touchstart', 'click', 'keydown', 'scroll'];
    events.forEach((event) => document.addEventListener(event, unlockAudio, { once: true, passive: true }));

    return () => {
      events.forEach((event) => document.removeEventListener(event, unlockAudio));
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fff7ed] text-slate-900">
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {sparks.map((spark) => (
          <span
            key={spark.id}
            className="confetti-spark"
            style={{
              left: spark.left,
              top: '-10%',
              width: spark.size,
              height: spark.size,
              animationDelay: spark.delay,
              animationDuration: spark.duration,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(253,224,71,0.35),_transparent_26%),radial-gradient(circle_at_top_right,_rgba(251,191,36,0.28),_transparent_22%),linear-gradient(180deg,_#fff7ed_0%,_#ffe4d6_100%)]" />
      <div className="absolute left-[-8rem] top-24 h-72 w-72 rounded-full bg-amber-300/25 blur-3xl" />
      <div className="absolute right-[-6rem] top-1/3 h-80 w-80 rounded-full bg-rose-300/25 blur-3xl" />

      <section className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-6 sm:px-6 lg:px-8">
        <div className="relative w-full overflow-hidden rounded-[2.25rem] border border-white/70 bg-white/68 shadow-[0_28px_90px_rgba(244,114,182,0.16)] backdrop-blur-xl">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[28rem] lg:min-h-[44rem]">
              <Image
                src="/hero.jpg"
                alt="รูปคนเกิด"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.06),rgba(15,23,42,0.58))]" />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6">
                <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/90 backdrop-blur-md">
                  yakkinramen
                </div>
                <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.22em] text-amber-100 backdrop-blur-md">
                  happy birthday
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <div className="max-w-xl rounded-[1.75rem] border border-white/20 bg-white/12 p-5 text-white backdrop-blur-md sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-200/90">
                    a quiet wish
                  </p>
                  <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                    สุขสันต์วันเกิด
                    <span className="mt-2 block bg-gradient-to-r from-amber-200 via-rose-200 to-orange-200 bg-clip-text text-transparent">
                      ขอให้ปีนี้นุ่มนวลและดีมาก ๆ
                    </span>
                  </h1>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-white/90 sm:text-base">
                    ขอให้ทุกวันเบา สว่าง และเต็มไปด้วยเรื่องดี ๆ ที่เกิดขึ้นแบบพอดีและงดงาม
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 p-5 sm:p-6 lg:p-8">
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.32em] text-rose-500">
                    for yakkinramen
                  </p>
                  <p className="mt-3 text-lg font-semibold leading-8 text-slate-800 sm:text-xl">
                    วันนี้ไม่ต้องเร่งอะไร ขอแค่ได้ยิ้ม ได้พัก และได้เป็นคนพิเศษที่สุดของวัน
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  <div className="rounded-3xl border border-rose-100 bg-rose-50/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-500">
                      warm
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      อุ่นใจทุกครั้งที่นึกถึง
                    </p>
                  </div>
                  <div className="rounded-3xl border border-amber-100 bg-amber-50/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-600">
                      light
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      เบาสบายและสดใสในทุกวัน
                    </p>
                  </div>
                  <div className="rounded-3xl border border-orange-100 bg-orange-50/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-orange-500">
                      love
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      มีแต่คนใจดีรายล้อมอยู่เสมอ
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/80 p-5 shadow-[0_18px_60px_rgba(251,191,36,0.12)] sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  music background
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  เพลงเล่นวนแบบซ่อนอยู่ เมื่อเข้าเว็บจะเริ่มพร้อมบรรยากาศของวันพิเศษ
                </p>
                <div className="pointer-events-none absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden opacity-0">
                  <YouTube
                    videoId={youtubeVideoId}
                    className="h-0 w-0"
                    iframeClassName="h-0 w-0"
                    opts={{
                      width: '0',
                      height: '0',
                      playerVars: {
                        autoplay: 1,
                        mute: 1,
                        loop: 1,
                        playlist: youtubeVideoId,
                        controls: 0,
                        rel: 0,
                        modestbranding: 1,
                        playsinline: 1,
                      },
                    }}
                    onReady={(event) => {
                      playerRef.current = event.target;
                      event.target.mute();
                      event.target.playVideo();
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
