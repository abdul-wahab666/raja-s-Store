import Image from "next/image";
import Link from "next/link";
import { FaBolt, FaBoxOpen, FaMoneyBillWave, FaUndoAlt } from "react-icons/fa";

const benefits = [
  { title: "Cash on Delivery", description: "Pay when your tech essentials reach your doorstep.", icon: FaMoneyBillWave },
  { title: "EasyPaisa", description: "Upload your payment screenshot at checkout for verification.", icon: FaMoneyBillWave },
  { title: "Returns support", description: "Get clear help with exchanges and returns.", icon: FaUndoAlt },
];

export function Hero() {
  return (
    <section className="store-hero store-tech-hero relative isolate overflow-hidden rounded-2xl border border-slate-700/70 text-white shadow-xl shadow-slate-900/10 sm:rounded-3xl">
      <div aria-hidden="true" className="store-tech-grid pointer-events-none absolute inset-0" />
      <div className="store-hero-grid relative grid items-center gap-6 p-5 sm:gap-8 sm:p-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:p-10">
        <div className="store-hero-copy min-w-0 text-center lg:text-left">
          <p className="store-hero-badge inline-flex max-w-full items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-200/5 px-3 py-2 text-xs font-semibold leading-relaxed text-cyan-100">
            <FaBolt className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
            <span>MOBILE · PC · EVERYDAY TECH</span>
          </p>
          <h1 className="store-hero-title mx-auto mt-5 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
            Level up your <span className="bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent">everyday tech.</span>
          </h1>
          <p className="store-hero-description mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-300 sm:text-base lg:mx-0">
            <span className="store-hero-description-full">Discover earbuds, audio gear, and mobile and PC essentials for your setup. Shop with Cash on Delivery or pay by EasyPaisa and upload your receipt for verification.</span>
            <span className="store-hero-description-compact">Earbuds, audio gear, and mobile and PC essentials, delivered across Pakistan.</span>
          </p>
          <div className="store-hero-actions mt-6 flex flex-col justify-center gap-3 min-[400px]:flex-row lg:justify-start">
            <Link href="/products" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-teal-300 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:brightness-110">
              <FaBoxOpen className="h-4 w-4 shrink-0" /> Explore electronics
            </Link>
            <a href="#how-it-works" className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-500/70 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/60 hover:bg-cyan-300/10">How ordering works</a>
          </div>
        </div>
        <div className="store-hero-image mx-auto w-full max-w-[440px]">
          <div className="store-hero-image-frame relative aspect-[4/3] overflow-visible">
            <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-cyan-300/15 blur-3xl" />
            <Image src="/tech-showroom.svg" alt="Wireless earbuds with a smartphone on the left and headphones on the right" fill priority sizes="(min-width: 1024px) 42vw, (min-width: 640px) 440px, 100vw" className="relative z-10 object-contain" />
          </div>
        </div>
      </div>
      <div className="store-hero-benefits grid gap-4 border-t border-white/10 bg-slate-950/25 p-5 sm:grid-cols-3 sm:p-6 lg:px-10">
        {benefits.map(({ title, description, icon: Icon }) => (
          <div key={title} className="flex min-w-0 items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-200/15 bg-teal-300/10 text-teal-200"><Icon className="h-4 w-4" /></span>
            <div><h2 className="text-sm font-semibold text-white">{title}</h2><p className="mt-1 text-xs leading-5 text-slate-400">{description}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
