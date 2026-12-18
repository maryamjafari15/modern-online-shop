import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  MoveUpRight,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const categories = [
  {
    name: "Everyday essentials",
    detail: "Easy pieces for every day",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
    className: "md:col-span-7",
  },
  {
    name: "The finishing touch",
    detail: "Accessories that make it yours",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85",
    className: "md:col-span-5",
  },
];

const benefits = [
  "Thoughtfully selected styles",
  "Simple and secure checkout",
  "A little something for every day",
];

export default function Home() {
  return (
    <main className='overflow-hidden bg-[#f8f7f3] text-[#20231f]'>
      <section className='mx-auto grid min-h-[660px] max-w-[1440px] grid-cols-1 items-center gap-10 px-6 pb-16 pt-12 md:grid-cols-2 md:px-12 lg:px-20 lg:pb-24 lg:pt-16'>
        <div className='relative z-10 order-2 max-w-xl md:order-1'>
          <div className='mb-7 inline-flex items-center gap-2 rounded-full border border-[#d9ddd4] bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#697267]'>
            <Sparkles size={14} />A fresh take on everyday style
          </div>
          <p className='mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#78836f]'>
            The new season edit
          </p>
          <h1 className='max-w-[620px] text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl'>
            Find your
            <br />
            <span className='font-serif font-normal italic text-[#78836f]'>
              everyday
            </span>{" "}
            favorite.
          </h1>
          <p className='mt-7 max-w-md text-base leading-8 text-[#70756d] sm:text-lg'>
            Thoughtful pieces, effortless combinations, and little details that
            make getting dressed feel good.
          </p>
          <div className='mt-9 flex flex-wrap items-center gap-4'>
            <Link
              href='/store'
              className='group inline-flex items-center gap-4 rounded-full bg-[#252a24] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#59634f]'
            >
              Explore the store
              <ArrowUpRight
                size={17}
                className='transition-transform group-hover:translate-x-1 group-hover:-translate-y-1'
              />
            </Link>
            <Link
              href='/store'
              className='inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-[#454c42] transition hover:text-[#879176]'
            >
              Discover the collection <ArrowRight size={16} />
            </Link>
          </div>
          <div className='mt-14 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#e1e2dc] pt-6'>
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className='flex items-center gap-2 text-xs text-[#74796f]'
              >
                <Check size={14} className='text-[#879176]' />
                {benefit}
              </div>
            ))}
          </div>
        </div>

        <div className='order-1 relative mx-auto w-full max-w-[620px] md:order-2'>
          <div className='absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#e6e8df] sm:-right-8 sm:-top-8 sm:h-44 sm:w-44' />
          <div className='relative ml-auto h-[430px] w-[88%] overflow-hidden rounded-t-[48%] rounded-b-[12px] sm:h-[550px]'>
            <img
              src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=90'
              alt='Model wearing a timeless neutral outfit'
              className='h-full w-full object-cover object-center'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent' />
          </div>
          <div className='absolute -bottom-5 left-0 flex max-w-[245px] items-center gap-3 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl shadow-black/5 backdrop-blur'>
            <div className='flex h-11 w-11 items-center justify-center rounded-full bg-[#edf0e8] text-[#69745f]'>
              <Heart size={19} />
            </div>
            <div>
              <p className='text-sm font-semibold'>Made to be loved</p>
              <p className='mt-1 text-xs text-[#858a80]'>
                Your next go-to starts here
              </p>
            </div>
          </div>
          <div className='absolute right-0 top-12 hidden -rotate-6 rounded-full border border-[#d5dacd] bg-[#f8f7f3] px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#6d7864] sm:block'>
            Style, made simple
          </div>
        </div>
      </section>

      <section className='bg-[#eeefe9] px-6 py-20 md:px-12 lg:px-20'>
        <div className='mx-auto max-w-[1280px]'>
          <div className='mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end'>
            <div>
              <p className='mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#7c876f]'>
                A little inspiration
              </p>
              <h2 className='text-3xl font-semibold tracking-[-0.04em] sm:text-4xl'>
                Pieces for your kind of day.
              </h2>
            </div>
            <Link
              href='/store'
              className='inline-flex items-center gap-2 text-sm font-semibold text-[#59634f] hover:gap-3'
            >
              Shop all products <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className='grid grid-cols-1 gap-5 md:grid-cols-12'>
            {categories.map((category) => (
              <Link
                href='/store'
                key={category.name}
                className={`group relative h-[330px] overflow-hidden rounded-2xl bg-[#d9ddd3] sm:h-[420px] ${category.className}`}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className='h-full w-full object-cover transition duration-700 group-hover:scale-105'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent' />
                <div className='absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white sm:p-8'>
                  <div>
                    <p className='mb-2 text-xs uppercase tracking-[0.2em] text-white/75'>
                      Explore the edit
                    </p>
                    <h3 className='text-2xl font-semibold tracking-tight sm:text-3xl'>
                      {category.name}
                    </h3>
                    <p className='mt-2 text-sm text-white/80'>
                      {category.detail}
                    </p>
                  </div>
                  <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 transition group-hover:bg-white group-hover:text-[#252a24]'>
                    <MoveUpRight size={19} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className='px-6 py-20 md:px-12 lg:px-20'>
        <div className='mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 rounded-[28px] bg-[#252a24] px-7 py-12 text-white sm:px-12 sm:py-16 md:flex-row md:items-center'>
          <div className='max-w-2xl'>
            <p className='mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#c3cbb8]'>
              Your next favorite is waiting
            </p>
            <h2 className='text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl'>
              A better everyday starts with one good find.
            </h2>
            <p className='mt-4 max-w-lg text-sm leading-7 text-white/65'>
              Take a look around and find something that feels like you.
            </p>
          </div>
          <Link
            href='/store'
            className='inline-flex shrink-0 items-center gap-4 rounded-full bg-[#e7e9df] px-7 py-4 text-sm font-semibold text-[#252a24] transition hover:bg-white'
          >
            Go to the store <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <footer className='border-t border-[#e4e5df] px-6 py-8 md:px-12 lg:px-20'>
        <div className='mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 text-xs text-[#858a80] sm:flex-row'>
          <p className='font-semibold tracking-[0.18em] text-[#343b32]'>
            EVERYDAY / EDIT
          </p>
          <p>Thoughtful style for everyday living.</p>
          <Link
            href='/store'
            className='inline-flex items-center gap-2 font-medium text-[#59634f] hover:text-[#252a24]'
          >
            Shop collection <ShoppingBag size={14} />
          </Link>
        </div>
      </footer>
    </main>
  );
}
