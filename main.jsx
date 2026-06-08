import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Check,
  CircleHelp,
  Compass,
  FileText,
  Layers3,
  Lightbulb,
  Repeat2,
  ShieldCheck,
  Sparkles,
  Target,
  Waves
} from "lucide-react";
import "./styles.css";

const painPoints = [
  "总是重复同样的问题",
  "明知道不该这样却控制不住",
  "容易过度承担责任",
  "总觉得是不是自己不够好"
];

const guides = [
  {
    number: "01",
    title: "为什么你总是在重复同一种人生模式",
    note: "从关系、情绪与选择里，看见重复出现的底层线索。"
  },
  {
    number: "02",
    title: "你最容易掉进哪一种旧循环",
    note: "辨认你最常进入的触发、反应和后续自责链条。"
  },
  {
    number: "03",
    title: "你最常掉进哪几种旧模式",
    note: "把模糊的困扰整理成可以被观察的模式清单。"
  },
  {
    number: "04",
    title: "你最深的旧伤根藏在哪里",
    note: "理解深层信念如何影响今天的亲密、边界与行动。"
  },
  {
    number: "05",
    title: "你现在最主要卡在哪一层",
    note: "定位当下真正需要看见的位置，而不是继续用力。"
  }
];

const outcomes = [
  { icon: Lightbulb, text: "看见重复背后的逻辑" },
  { icon: Repeat2, text: "识别主要循环" },
  { icon: Target, text: "找到高频旧模式" },
  { icon: Layers3, text: "理解深层原因" },
  { icon: Compass, text: "找到下一步方向" }
];

const faq = [
  {
    q: "这是不是心理学课程？",
    a: "不是。它不是疗愈课程，也不是鸡汤式成长课，而是一套帮助你整理旧模式的结构地图。它更关注“我为什么会这样重复”，而不是给你一个立刻变好的承诺。"
  },
  {
    q: "我的问题会不会太复杂？",
    a: "复杂并不代表不能被看清。指南不会把你的经历简单归类，而是帮助你先找到重复出现的线索、反应系统和卡住的位置。"
  },
  {
    q: "我学过很多成长内容还适合买吗？",
    a: "适合。很多人真正缺的不是更多道理，而是把学过的内容放回自己的真实循环里，看见它们到底卡在了哪一层。"
  }
];

const traps = [
  "过度共情",
  "取悦别人",
  "过度思考",
  "责任过载",
  "情绪自责",
  "关系误读",
  "过度内化"
];

function Button({ children, className = "" }) {
  return (
    <a
      href="#checkout"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-medium text-paper shadow-soft transition hover:-translate-y-0.5 hover:bg-[#242520] focus:outline-none focus:ring-4 focus:ring-clay/20 ${className}`}
    >
      {children}
      <ArrowRight size={18} strokeWidth={1.8} />
    </a>
  );
}

function SectionLabel({ children }) {
  return (
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-clay">
      {children}
    </p>
  );
}

function App() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <section className="mx-auto grid w-full max-w-7xl gap-12 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:pb-28 lg:pt-10">
        <div className="flex flex-col justify-center">
          <div className="mb-10 flex items-center gap-3 text-sm text-muted">
            <span className="h-px w-12 bg-clay/50" />
            数字 PDF 指南
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-6xl">
            为什么你总是在相似的地方重复？
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-9 text-muted sm:text-xl">
            也许真正困住你的，不是性格、能力或情绪，而是一套已经运行太久的旧模式。
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button>立即获取</Button>
            <p className="max-w-sm text-sm leading-6 text-muted">
              一份给高敏、容易过度思考、也厌倦了反复自责的女性的清晰地图。
            </p>
          </div>
        </div>

        <div className="relative flex items-center justify-center lg:justify-end">
          <div className="w-full max-w-md rounded-[2rem] border border-linen bg-[#FCFAF6]/85 p-6 shadow-soft backdrop-blur">
            <div className="flex items-center justify-between border-b border-linen pb-5">
              <div>
                <p className="text-sm text-muted">旧模式识别地图</p>
                <p className="mt-1 text-2xl font-semibold">5 份 PDF 指南</p>
              </div>
              <FileText className="text-clay" size={34} strokeWidth={1.5} />
            </div>
            <div className="space-y-4 py-6">
              {["关系里的反复", "情绪后的自责", "行动前的耗竭"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/55 px-4 py-3">
                  <Check size={18} className="text-sage" />
                  <span className="text-sm text-muted">{item}</span>
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-ink p-5 text-paper">
              <p className="text-sm text-paper/70">核心结果</p>
              <p className="mt-2 text-xl leading-8">不是更用力改变，而是先看清自己到底在重复什么。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-linen bg-[#FCFAF6] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionLabel>你可能正在经历</SectionLabel>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {painPoints.map((point) => (
              <article key={point} className="rounded-2xl border border-linen bg-paper p-6">
                <Waves className="mb-8 text-clay" size={28} strokeWidth={1.4} />
                <h2 className="text-lg font-medium leading-8">{point}</h2>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12">
        <div>
          <SectionLabel>什么是旧模式</SectionLabel>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            它不是你的缺陷，而是长期自动运行的反应系统。
          </h2>
        </div>
        <div className="space-y-6 text-base leading-8 text-muted sm:text-lg sm:leading-9">
          <p>
            真正让人反复卡住的，不一定是能力问题，而是一套在过去形成、后来被身体和信念熟练执行的反应方式。
          </p>
          <p>
            当类似的关系、评价、压力或不确定感出现时，你可能会自动进入熟悉的循环：解释、承担、压抑、讨好、反复复盘，然后把结果归因成“我不够好”。
          </p>
          <p>
            《旧模式识别地图》做的不是替你下诊断，而是把这些自动反应整理成可以被看见的结构。清楚之后，下一步才有方向。
          </p>
        </div>
      </section>

      <section className="bg-mist/30 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionLabel>你将获得</SectionLabel>
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
              5 份 PDF，把模糊的卡住变成可以观察的地图。
            </h2>
            <p className="max-w-md text-base leading-8 text-muted">
              每一份都对应一个关键问题，帮助你从“我怎么又这样”走向“我知道这里发生了什么”。
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {guides.map((guide) => (
              <article key={guide.number} className="flex min-h-72 flex-col rounded-2xl border border-white/80 bg-[#FCFAF6] p-6 shadow-[0_16px_45px_rgba(73,64,50,0.06)]">
                <span className="text-sm font-semibold text-clay">{guide.number}</span>
                <h3 className="mt-8 text-xl font-semibold leading-8">{guide.title}</h3>
                <p className="mt-auto pt-8 text-sm leading-7 text-muted">{guide.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
        <SectionLabel>购买后的清晰感</SectionLabel>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {outcomes.map(({ icon: Icon, text }) => (
            <div key={text} className="rounded-2xl border border-linen bg-[#FCFAF6] p-5">
              <Icon className="mb-6 text-sage" size={28} strokeWidth={1.5} />
              <p className="text-base font-medium leading-7">✓ {text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-linen bg-[#FCFAF6] py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionLabel>FAQ</SectionLabel>
          <div className="space-y-4">
            {faq.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-linen bg-paper p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
                  <span>{item.q}</span>
                  <CircleHelp className="shrink-0 text-clay transition group-open:rotate-45" size={24} strokeWidth={1.5} />
                </summary>
                <p className="mt-5 text-base leading-8 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="checkout" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="rounded-[2rem] border border-linen bg-[#FCFAF6] p-7 shadow-soft">
            <SectionLabel>订单确认</SectionLabel>
            <h2 className="text-2xl font-semibold leading-9">《旧模式识别地图》</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              包含 5 份 PDF 指南，购买后用于自我识别、复盘和定位下一步成长方向。
            </p>
            <div className="mt-8 space-y-4 border-t border-linen pt-6">
              {["电子版 PDF", "适合反复阅读与标记", "无需预约或等待"].map((item) => (
                <p key={item} className="flex items-center gap-3 text-sm text-muted">
                  <Check size={17} className="text-sage" />
                  {item}
                </p>
              ))}
            </div>
          </aside>

          <label className="flex cursor-pointer flex-col gap-6 rounded-[2rem] border border-clay/25 bg-[#FCFAF6] p-7 shadow-soft sm:flex-row sm:items-start">
            <input type="checkbox" defaultChecked className="mt-1 h-5 w-5 accent-[#7B6D58]" />
            <div className="flex-1">
              <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-start">
                <div>
                  <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-wheat/45 px-4 py-2 text-xs font-semibold text-[#6D5842]">
                    <Sparkles size={14} /> 推荐加购
                  </p>
                  <h2 className="text-2xl font-semibold leading-9 sm:text-3xl">
                    《高敏女性最常见的7个旧系统陷阱》
                  </h2>
                </div>
                <div className="rounded-2xl bg-ink px-5 py-3 text-paper">
                  <p className="text-sm text-paper/70">Order Bump</p>
                  <p className="text-xl font-semibold">一并获取</p>
                </div>
              </div>
              <p className="mt-5 max-w-3xl text-base leading-8 text-muted">
                帮助你快速识别自己每天最容易陷入的具体模式，并获得更容易执行的调整方向。
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {traps.map((trap) => (
                  <span key={trap} className="rounded-full border border-linen bg-white/65 px-4 py-3 text-sm text-muted">
                    {trap}
                  </span>
                ))}
              </div>
            </div>
          </label>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <ShieldCheck className="mx-auto mb-8 text-sage" size={42} strokeWidth={1.4} />
          <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
            很多时候，清楚不是终点。
            <br />
            但它是改变真正开始的地方。
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted">
            从今天开始，不再只问“我为什么不够好”，而是看见那套让你反复回到原点的旧模式。
          </p>
          <div className="mt-10">
            <Button className="px-10">立即购买</Button>
          </div>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
