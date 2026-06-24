import Image from "next/image";
import { BookingForm } from "./BookingForm";

const services = [
  ["浴", "基础沐浴", "温水冲洗、低刺激洗剂、护毛素、快速吸水和分层吹干。"],
  ["剪", "局部修剪", "脚底毛、腹底毛、眼周、臀部卫生区精修，减少打滑和藏污。"],
  ["护", "皮毛养护", "去浮毛、开结、保湿护理，适合换毛期和毛发干涩的宠物。"],
  ["安", "敏感安抚", "对怕水、怕吹风的宠物采用慢节奏护理，减少应激。"]
] as const;

const packages = [
  {
    tag: "日常清洁",
    name: "轻享洗护",
    description: "适合短毛、小型犬猫的日常清洁。",
    price: "¥98",
    featured: false,
    items: ["基础沐浴与护毛", "耳道清洁、指甲修剪", "脚底毛与肛周护理"]
  },
  {
    tag: "最受欢迎",
    name: "精致洗护",
    description: "适合中长毛、换毛期或需要更细致护理的宠物。",
    price: "¥168",
    featured: true,
    items: ["轻享洗护全部项目", "去浮毛与开结梳理", "保湿护毛与造型吹干"]
  },
  {
    tag: "造型护理",
    name: "美容造型",
    description: "适合贵宾、比熊、雪纳瑞等需要造型修剪的犬种。",
    price: "¥268",
    featured: false,
    items: ["精致洗护全部项目", "犬种标准或生活造型", "护理后照片记录"]
  }
] as const;

const reviews = [
  ["我家柴犬很怕吹风，美容师一直在安抚，洗完没有炸毛，回家还睡得很香。", "豆包家长"],
  ["玻璃房能看到护理过程，价格也提前说清楚。猫咪毛结处理得很温柔。", "糯米家长"],
  ["洗完香味很淡，不刺鼻。脚底毛修得干净，店里也没有乱糟糟的味道。", "Lucky 家长"]
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-6 border-b border-line/75 bg-paper/90 px-[clamp(18px,5vw,72px)] py-3.5 backdrop-blur">
      <a className="flex items-center gap-2.5 whitespace-nowrap font-extrabold" href="#top" aria-label="毛孩子浴室首页">
        <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-mint text-white shadow-[0_8px_20px_rgba(47,143,131,0.28)]">
          爪
        </span>
        <span>毛孩子浴室</span>
      </a>
      <nav className="hidden items-center gap-[clamp(12px,2vw,28px)] text-[15px] text-[#344054] sm:flex" aria-label="页面导航">
        <a className="border-b-2 border-transparent py-2 hover:border-mint hover:text-mint-dark" href="#services">
          服务
        </a>
        <a className="border-b-2 border-transparent py-2 hover:border-mint hover:text-mint-dark" href="#prices">
          套餐
        </a>
        <a className="border-b-2 border-transparent py-2 hover:border-mint hover:text-mint-dark" href="#booking">
          预约
        </a>
        <a className="border-b-2 border-transparent py-2 hover:border-mint hover:text-mint-dark" href="#location">
          门店
        </a>
      </nav>
      <a className="button-primary hidden sm:inline-flex" href="#booking">
        立即预约
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-art grid min-h-[82vh] items-center px-[clamp(18px,5vw,72px)] pb-8 pt-[clamp(34px,6vw,74px)]" aria-label="宠物洗护门店介绍">
      <div className="w-full max-w-[690px]">
        <div className="mb-[18px] inline-flex items-center gap-2 rounded-full border border-mint/30 bg-white/80 px-3 py-1.5 text-sm font-extrabold text-mint-dark">
          温和洗护 · 透明护理 · 当日可约
        </div>
        <h1 className="m-0 text-[clamp(42px,7vw,86px)] font-extrabold leading-none">
          给宠物一次舒服、干净、有耐心的洗护。
        </h1>
        <p className="my-6 max-w-[580px] text-[clamp(17px,2vw,21px)] text-[#344054]">
          从基础沐浴到深层养护，我们按宠物体型、毛量和敏感程度安排流程。全程可视化护理，洗完香香软软，回家不闹脾气。
        </p>
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <a className="button-primary" href="#booking">
            预约洗护
          </a>
          <a className="button-secondary" href="#prices">
            查看套餐
          </a>
        </div>
        <div className="grid max-w-[610px] grid-cols-1 overflow-hidden rounded-lg border border-line/90 bg-white/80 shadow-soft sm:grid-cols-3" aria-label="门店亮点">
          {[
            ["1 对 1", "专属美容师护理"],
            ["45-120 分钟", "按体型安排时长"],
            ["可视洗护", "家长安心等待"]
          ].map(([value, label]) => (
            <div className="border-b border-line p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0" key={value}>
              <strong className="block text-[22px] leading-tight">{value}</strong>
              <span className="mt-1 block text-[13px] text-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section-shell bg-paper" id="services">
      <div className="section-head">
        <h2>洗护不赶场，每一步都照顾到。</h2>
        <p>针对猫狗不同性格和毛发状态，先检查皮肤与毛结，再选择合适水温、洗剂和吹干方式。</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {services.map(([icon, title, description]) => (
          <article className="rounded-lg border border-line bg-white p-6 shadow-[0_12px_30px_rgba(31,56,76,0.08)]" key={title}>
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-md bg-soft text-xl font-extrabold text-mint-dark">{icon}</div>
            <h3 className="mb-2 text-xl font-extrabold">{title}</h3>
            <p className="m-0 text-[15px] text-muted">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Prices() {
  return (
    <section className="section-shell bg-soft" id="prices">
      <div className="section-head">
        <h2>清楚标价，按需选择。</h2>
        <p>最终价格会根据体型、毛量、毛结和特殊护理需求确认，预约前先沟通。</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {packages.map((item) => (
          <article
            className={`rounded-lg border p-6 shadow-[0_12px_30px_rgba(31,56,76,0.08)] ${
              item.featured ? "border-mint bg-mint-dark text-white shadow-[0_18px_42px_rgba(31,98,91,0.22)]" : "border-line bg-white"
            }`}
            key={item.name}
          >
            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold ${item.featured ? "bg-white/15 text-white" : "bg-soft text-mint-dark"}`}>
              {item.tag}
            </span>
            <h3 className="mb-2 mt-4 text-2xl font-extrabold">{item.name}</h3>
            <p className={`min-h-[52px] text-[15px] ${item.featured ? "text-white/80" : "text-muted"}`}>{item.description}</p>
            <div className="my-5 text-4xl font-extrabold">
              {item.price} <small className="text-base font-extrabold">起</small>
            </div>
            <ul className="mb-6 grid gap-2 text-[15px]">
              {item.items.map((line) => (
                <li className="flex gap-2" key={line}>
                  <span className={item.featured ? "text-warmyellow" : "text-mint"}>✓</span>
                  {line}
                </li>
              ))}
            </ul>
            <a className={item.featured ? "button-primary bg-coral" : "button-secondary"} href="#booking">
              选这个
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Booking() {
  return (
    <section className="section-shell bg-paper" id="booking">
      <div className="grid items-center gap-[clamp(28px,5vw,64px)] lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="mb-4 text-[clamp(30px,4vw,48px)] font-extrabold leading-tight">预约一个舒服的洗澡时间。</h2>
          <p className="text-[17px] text-muted">
            填写宠物信息后，我们会尽快确认时间和护理方案。到店前无需空腹，猫咪建议使用航空箱，狗狗记得带牵引。
          </p>
          <div className="mt-6 grid gap-3 rounded-lg border border-line bg-soft p-5">
            <div className="flex items-center justify-between gap-5 border-b border-line pb-3 last:border-b-0 last:pb-0">
              <span className="text-muted">周一至周五</span>
              <strong>10:00 - 20:00</strong>
            </div>
            <div className="flex items-center justify-between gap-5 border-b border-line pb-3 last:border-b-0 last:pb-0">
              <span className="text-muted">周六至周日</span>
              <strong>09:30 - 21:00</strong>
            </div>
            <div className="flex items-center justify-between gap-5">
              <span className="text-muted">客服热线</span>
              <strong>021-8888 6622</strong>
            </div>
          </div>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="section-shell bg-soft">
      <div className="section-head">
        <h2>来过的家长这样说。</h2>
        <p>我们把评价看得很重，因为宠物不会自己写差评，但它们会用状态告诉我们。</p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {reviews.map(([quote, author]) => (
          <article className="rounded-lg border border-line bg-white p-6 shadow-[0_12px_30px_rgba(31,56,76,0.08)]" key={author}>
            <div className="mb-3 text-warmyellow">★★★★★</div>
            <p className="m-0 text-[#344054]">{quote}</p>
            <strong className="mt-5 block">{author}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function Location() {
  return (
    <section className="section-shell bg-paper" id="location">
      <div className="grid items-center gap-[clamp(28px,5vw,64px)] lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="mb-4 text-[clamp(30px,4vw,48px)] font-extrabold leading-tight">门店信息</h2>
          <p className="mb-3 text-[17px] text-muted">雄安新区易城西街与文德路附近，邻近招商·公园1872、雄安易安邻里中心与雄安科创中心。</p>
          <p className="mb-6 text-[17px] text-muted">到店后请先让宠物适应环境，我们会做简单皮肤、耳朵和毛结检查，再确认护理项目。</p>
          <a className="button-primary" href="#booking">
            预约到店
          </a>
        </div>
        <div className="overflow-hidden rounded-lg border border-line bg-white shadow-soft" aria-label="门店位置示意图">
          <Image
            src="/pet-cartoon-map.png"
            alt="毛孩子浴室位于雄安新区易城西街与文德路附近的宠物卡通风格地图"
            width={1586}
            height={992}
            className="h-auto w-full object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 bg-[#202124] px-[clamp(18px,5vw,72px)] py-6 text-sm text-white/80">
      <span>© 2026 毛孩子浴室 Pet Spa</span>
      <span>文明养宠 · 预约优先 · 到店先评估</span>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <Prices />
        <Booking />
        <Reviews />
        <Location />
      </main>
      <Footer />
    </>
  );
}
