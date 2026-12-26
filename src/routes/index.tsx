import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Flame,
  HeartPulse,
  Sparkles,
  Droplets,
  Package,
  Fuel,
  ShieldCheck,
  Truck,
  BadgeCheck,
  Wallet,
  Headphones,
  RefreshCcw,
  Star,
  CheckCircle2,
  Minus,
  Plus,
} from "lucide-react";

import { Countdown } from "@/components/Countdown";
import heroCookware from "@/assets/hero-cookware.jpg";
import lifestyleCooking from "@/assets/lifestyle-cooking.jpg";
import productPot from "@/assets/product-pot.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const UNIT_PRICE = 6350;

const benefits = [
  {
    icon: Flame,
    title: "যেকোনো চুলায় ব্যবহারযোগ্য",
    desc: "গ্যাস, ইনডাকশন সহ সব ধরনের চুলায় ব্যবহার করতে পারবেন।",
  },
  {
    icon: HeartPulse,
    title: "স্বাস্থ্যকর জীবনযাপন",
    desc: "কম তেলেই সুস্বাদু রান্না, পরিবারের সবার জন্য স্বাস্থ্যকর খাবার।",
  },
  {
    icon: Sparkles,
    title: "খাবার লেগে যায় না",
    desc: "নন-স্টিক মার্বেল কোটিং, খাবার পুড়ে বা লেগে যায় না।",
  },
  { icon: Droplets, title: "পরিষ্কার করা সহজ", desc: "রান্নার পর পাত্র ধোয়ার কষ্ট অনেক কমে যায়।" },
  {
    icon: Package,
    title: "এক সেটে সব প্রয়োজন",
    desc: "ভাজা, রান্না, স্যুপ, তরকারি—সবকিছুই সহজে করা যায়।",
  },
  { icon: Fuel, title: "গ্যাস কম লাগে", desc: "হেভি বেড কাস্টিং অনেকক্ষণ তাপ ধরে রাখে, খরচ কমে।" },
];

const trustPoints = [
  {
    icon: Truck,
    title: "সারা বাংলাদেশে ক্যাশ অন ডেলিভারি",
    desc: "হাতে পাওয়ার পরেই টাকা দিন, আগে নয়।",
  },
  {
    icon: BadgeCheck,
    title: "যা দেখছেন তাই পাচ্ছেন",
    desc: "প্রোডাক্ট চেক করেই আপনাকে ডেলিভারি করি।",
  },
  { icon: Wallet, title: "অগ্রিম পেমেন্ট লাগবে না", desc: "১০০% নিরাপদ শপিং এক্সপেরিয়েন্স।" },
  {
    icon: Headphones,
    title: "বিশ্বস্ত কাস্টমার সাপোর্ট",
    desc: "যেকোনো প্রশ্নে আমাদের টিম সবসময় প্রস্তুত।",
  },
  { icon: RefreshCcw, title: "সহজ রিটার্ন গ্যারান্টি", desc: "সমস্যা হলে ঝামেলাহীন এক্সচেঞ্জ / রিটার্ন।" },
  {
    icon: ShieldCheck,
    title: "১ বছরের রিপ্লেসমেন্ট গ্যারান্টি",
    desc: "সম্পূর্ণ ফ্রিতে রিপ্লেসমেন্ট গ্যারান্টি পাচ্ছেন।",
  },
];

const testimonials = [
  {
    name: "রুমানা আক্তার",
    city: "ঢাকা",
    text: "সেটটা হাতে পেয়ে খুব খুশি! রান্না লেগে যায় না, ধোয়াও সহজ। কম তেলে চমৎকার রান্না হয়।",
  },
  {
    name: "সাদিয়া ইসলাম",
    city: "চট্টগ্রাম",
    text: "দাম হিসেবে কোয়ালিটি অসাধারণ। ৯ পিসে সংসারের সব রান্নার কাজ হয়ে যায়।",
  },
  {
    name: "নুসরাত জাহান",
    city: "সিলেট",
    text: "ক্যাশ অন ডেলিভারিতে পেয়েছি, আগে টাকা দিতে হয়নি। প্যাকেজিং খুব সুন্দর ছিল।",
  },
];

function Index() {
  const [qty, setQty] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const total = UNIT_PRICE * qty;

  const scrollToOrder = () => {
    document.getElementById("orderform")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(
      () => document.getElementById("thankyou")?.scrollIntoView({ behavior: "smooth" }),
      50,
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Announcement bar */}
      <div className="bg-primary py-2 text-center text-sm font-semibold text-primary-foreground">
        🔥 ফ্রি ডেলিভারি — শুধু প্রথম ১০০ জনের জন্য!
      </div>

      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-hero text-cream">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-copper/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2 md:items-center md:py-16">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
              অফার শেষ হতে সময় বাকি
            </p>
            <Countdown hours={23} />
            <h1 className="mt-7 text-3xl leading-tight sm:text-4xl md:text-5xl">
              ইতিহাসের সবচেয়ে বড় <span className="text-gradient-copper">৯ পিস কুকিং সেট!</span>
            </h1>
            <p className="mt-4 max-w-lg text-base text-cream/80 sm:text-lg">
              একটা কুকিং সেটের মাধ্যমে রান্নার সব টেনশন দূর করুন। আলাদা কিনলে ৮,৫০০+, এখন পাচ্ছেন মাত্র{" "}
              <span className="font-bold text-gold">৳৬,৩৫০</span> টাকায়। সাথে ১ বছরের রিপ্লেসমেন্ট
              গ্যারান্টি একদম ফ্রি!
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={scrollToOrder}
                className="rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-warm transition-transform hover:scale-[1.03]"
              >
                🛒 ফ্রি ডেলিভারিতে এখনই কিনুন
              </button>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-cream/80">
              <span className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-gold" /> ফ্রি ডেলিভারি
              </span>
              <span className="flex items-center gap-2">
                <Wallet className="h-4 w-4 text-gold" /> ক্যাশ অন ডেলিভারি
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-gold" /> ১ বছর গ্যারান্টি
              </span>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-gold/20 shadow-warm">
              <img
                src={heroCookware}
                alt="Kiam ৯ পিস ডাই-কাস্ট কুকিং সেট"
                width={1280}
                height={1280}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-4 rounded-2xl bg-cream px-5 py-3 text-espresso shadow-warm">
              <p className="font-display text-2xl font-bold">৯ পিস</p>
              <p className="text-xs">সম্পূর্ণ সেট</p>
            </div>
          </div>
        </div>
      </header>

      {/* Benefits */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-2xl sm:text-3xl">
            কেন এই <span className="text-gradient-copper">Kiam কুকিং সেট</span> আপনার প্রয়োজন?
          </h2>
          <p className="mt-3 text-muted-foreground">রান্নাকে সহজ, স্বাস্থ্যকর ও ঝামেলামুক্ত করে তোলে</p>
        </div>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition-transform hover:-translate-y-1"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <b.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <button
            onClick={scrollToOrder}
            className="rounded-full bg-primary px-8 py-4 font-bold text-primary-foreground shadow-warm transition-transform hover:scale-[1.03]"
          >
            অর্ডার করতে ক্লিক করুন
          </button>
        </div>
      </section>

      {/* Lifestyle banner */}
      <section className="bg-espresso text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-gold/20 shadow-warm">
            <img
              src={lifestyleCooking}
              alt="কম তেলে স্বাস্থ্যকর রান্না"
              width={1280}
              height={960}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl">রান্নায় শান্তি চাইলে — এই কুকিং সেট লাগবে!</h2>
            <ul className="mt-6 space-y-3">
              {[
                "নন-স্টিক মার্বেল কোটিং — সহজে রান্না, সহজে পরিষ্কার",
                "হেভি বেড কাস্টিং — লং লাস্টিং পারফরম্যান্স",
                "হিট রেজিস্ট্যান্ট গ্লাস লিড",
                "টেকসই ও দীর্ঘস্থায়ী, বছরের পর বছর ব্যবহারযোগ্য",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-cream/85">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-2xl sm:text-3xl">আমাদের প্রতি আস্থা রেখেছেন হাজারো গ্রাহক</h2>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1.5 text-sm font-semibold text-secondary">
            ✅ ৫,০০০+ পরিবার ইতিমধ্যে ব্যবহার করছেন
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <div className="mb-3 flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-sm text-foreground/90">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-secondary">
                {t.name} <span className="font-normal text-muted-foreground">— {t.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Why buy */}
      <section className="bg-muted/60">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="mb-10 text-center text-2xl sm:text-3xl">
            🛒 কেন <span className="text-gradient-copper">Super Store</span> থেকেই কিনবেন?
          </h2>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trustPoints.map((p) => (
              <div key={p.title} className="flex gap-4 rounded-2xl bg-card p-5 shadow-soft">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <p.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto max-w-4xl px-5 py-16 text-center">
        <div className="overflow-hidden rounded-3xl bg-gradient-hero p-8 text-cream shadow-warm sm:p-12">
          <h2 className="text-2xl sm:text-3xl">Kiam 9 Pcs Cooking Set — Die Casting</h2>
          <div className="mt-6 flex items-center justify-center gap-4">
            <span className="text-lg text-cream/60 line-through">৳৮,৫০০</span>
            <span className="font-display text-5xl font-bold text-gold">৳৬,৩৫০</span>
          </div>
          <p className="mt-3 text-cream/80">অফারটি আজকেই শেষ — ফ্রি ডেলিভারি শুধু প্রথম ১০০ জনের জন্য</p>
          <button
            onClick={scrollToOrder}
            className="mt-8 rounded-full bg-primary px-10 py-4 text-base font-bold text-primary-foreground shadow-warm transition-transform hover:scale-[1.03]"
          >
            অর্ডার করতে চাই
          </button>
        </div>
      </section>

      {/* Order form */}
      <section id="orderform" className="bg-muted/60">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <div className="mb-8 text-center">
            <h2 className="text-2xl sm:text-3xl">অর্ডার করতে নিচের ফর্মটি পূরণ করুন</h2>
            <p className="mt-2 text-muted-foreground">
              অফারটি সীমিত সময়ের জন্য, শেষ হওয়ার আগেই অর্ডার করুন
            </p>
          </div>

          {submitted ? (
            <div
              id="thankyou"
              className="rounded-3xl border border-border bg-card p-10 text-center shadow-soft"
            >
              <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
              <h3 className="mt-4 text-2xl">ধন্যবাদ! আপনার অর্ডার গ্রহণ করা হয়েছে</h3>
              <p className="mt-3 text-muted-foreground">
                আমাদের একজন প্রতিনিধি খুব শীঘ্রই কল করে অর্ডার কনফার্ম করবেন। পণ্য হাতে পেয়ে মূল্য পরিশোধ
                করুন।
              </p>
              <p className="mt-4 font-display text-xl font-bold text-primary">
                সর্বমোট: ৳{total.toLocaleString()}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-5">
              {/* Product summary */}
              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:col-span-2">
                <img
                  src={productPot}
                  alt="Kiam কুকিং সেট"
                  width={768}
                  height={768}
                  loading="lazy"
                  className="mb-4 w-full rounded-2xl bg-muted object-cover"
                />
                <h3 className="text-base">Kiam 9 Pcs Cooking Set Essentials Die Casting</h3>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">পরিমাণ</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted"
                      aria-label="কমান"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-6 text-center font-semibold">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted"
                      aria-label="বাড়ান"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <dt>সাবটোটাল</dt>
                    <dd>৳{total.toLocaleString()}</dd>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <dt>ডেলিভারি</dt>
                    <dd className="font-semibold text-primary">ফ্রি</dd>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2 text-base font-bold text-foreground">
                    <dt>সর্বমোট</dt>
                    <dd>৳{total.toLocaleString()}</dd>
                  </div>
                </dl>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-border bg-card p-6 shadow-soft md:col-span-3"
              >
                <h3 className="mb-4 text-lg">আপনার ইনফরমেশন দিন</h3>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium" htmlFor="name">
                      সম্পূর্ণ নাম <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="name"
                      required
                      type="text"
                      placeholder="আপনার নাম লিখুন"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium" htmlFor="phone">
                      ফোন নাম্বার <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="phone"
                      required
                      type="tel"
                      inputMode="numeric"
                      placeholder="01XXXXXXXXX"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium" htmlFor="address">
                      সম্পূর্ণ ঠিকানা <span className="text-destructive">*</span>
                    </label>
                    <textarea
                      id="address"
                      required
                      rows={3}
                      placeholder="হোম ডেলিভারির জন্য সম্পূর্ণ ঠিকানা দিন"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-muted px-4 py-3 text-sm">
                    <Wallet className="h-5 w-5 text-primary" />
                    <span>ক্যাশ অন ডেলিভারি — পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন</span>
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-6 w-full rounded-full bg-primary py-4 text-base font-bold text-primary-foreground shadow-warm transition-transform hover:scale-[1.02]"
                >
                  অর্ডার কনফার্ম করুন — ৳{total.toLocaleString()}
                </button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  আপনার তথ্য শুধু অর্ডার প্রসেস করার জন্য ব্যবহৃত হবে।
                </p>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-espresso py-10 text-center text-cream/70">
        <p className="font-display text-xl font-bold text-cream">Super Store</p>
        <p className="mt-2 text-sm">Super Store শপের সাথে থাকার জন্য ধন্যবাদ।</p>
        <p className="mt-1 text-sm">📞 কাস্টমার সাপোর্ট: 01830-063901</p>
      </footer>
    </div>
  );
}
