import { type ReactNode, useEffect } from "react";
import { RouterProvider, createBrowserRouter, Link, NavLink, useParams } from "react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

function useDocumentTitle(title: string) {
  useEffect(() => { document.title = `${title} | HUNAGYU`; }, [title]);
}
import workA from "@/imports/Desktop/b7f5217846169092fcb83a811b60c2af21900ea1.png";
import workB from "@/imports/Desktop/c37b12ca00597dfa571b9e39ae7ee902f4d98d99.png";
import workC from "@/imports/Desktop/82e6505d6decd016d1b3fe4c87d56d6055475212.png";
import workD from "@/imports/Desktop/a76980eecf8d04f3b176fe51c6ed16a9f0e6d8dc.png";

const works = [
  { image: workA, title: "精选案例", type: "SAAS", desc: "精选案例说明", role: "产品设计师", slug: "selected-case" },
  { image: workB, title: "精选案例", type: "SAAS", desc: "精选案例说明", role: "产品设计师", slug: "finance-dashboard" },
  { image: workC, title: "精选案例", type: "SAAS", desc: "精选案例说明", role: "产品设计师", slug: "design-system" },
  { image: workD, title: "精选案例", type: "DATA", desc: "精选案例说明", role: "可视化设计师", slug: "data-screen" },
];

function ActiveMark() {
  return <span className="absolute bottom-[11px] left-1/2 h-2 w-3 -translate-x-1/2 bg-[#0033ff] blur-[2px] [clip-path:polygon(50%_0,100%_100%,0_100%)]" />;
}

function Header() {
  const nav = [
    { to: "/", label: "首页" },
    { to: "/projects", label: "项目" },
    { to: "/about", label: "关于" },
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-[60px] justify-center bg-white/95 backdrop-blur-sm">
      <div className="flex w-full max-w-[1920px] items-center justify-center px-5 sm:justify-between">
        <Link to="/" className="hidden h-full items-center px-3 text-sm font-medium tracking-[1.4px] text-[#141414] sm:flex">HUNAGYU</Link>
        <nav className="flex h-full flex-1 items-center sm:flex-none">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `relative flex h-full flex-1 items-center justify-center px-5 text-sm transition-colors sm:flex-none ${isActive ? "font-medium text-[#141414]" : "font-normal text-[#141414]/60 hover:text-[#141414]"}`}>
              {({ isActive }) => <>{item.label}{isActive && <ActiveMark />}</>}
            </NavLink>
          ))}
          <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="relative flex h-full flex-1 items-center justify-center px-5 text-sm font-normal text-[#141414]/60 transition-colors hover:text-[#141414] sm:flex-none">联系</button>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer id="contact" className="flex w-full justify-center bg-[#141414] text-white">
      <div className="flex w-full max-w-[1920px] flex-col items-center gap-6 px-5 py-16 text-center uppercase">
        <div className="space-y-2"><p className="text-xs tracking-[0.48px] text-white/40">Get In Touch</p><h2 className="text-[28px] font-medium leading-9 tracking-[2.8px]">期待与你的合作</h2></div>
        <div className="grid size-24 place-items-center bg-[#d9d9d9] text-xs tracking-widest text-[#141414]/40">QR</div>
        <a href="mailto:hello@hunagyu.design" className="border border-white/20 px-8 py-2 text-sm font-normal tracking-[0.56px] text-white/40 transition hover:border-white/50 hover:text-white">立即联系</a>
      </div>
    </footer>
  );
}

function ArrowButton({ children, to = "/projects" }: { children: string; to?: string }) {
  return <Link to={to} className="group flex items-center py-[5px] text-sm font-normal text-[#141414]/60 uppercase transition hover:text-[#141414]">{children}<span className="ml-0 flex w-6 justify-end overflow-hidden"><ArrowRight className="size-4 transition group-hover:translate-x-1" strokeWidth={1.5} /></span></Link>;
}

function Home() {
  useDocumentTitle("首页");
  return (
    <main className="w-full pt-[60px]">
      <section className="mx-auto flex w-full max-w-[1920px] flex-col justify-center px-9 pb-24 pt-[100px] sm:pt-[100px]"><h1 className="max-w-5xl break-words text-[32px] font-medium leading-[48px] tracking-[-0.02em] text-[#141414] lg:text-[44px] lg:leading-[60px]">不设限是给自己最大的奖励</h1><p className="mt-8 text-base text-[#141414]/40">HUNAGYU</p></section>
      <section className="px-0 sm:px-5 lg:px-9"><div className="mx-auto grid max-w-[1848px] grid-cols-3 gap-x-4 gap-y-6 rounded-lg bg-[#f7f7f7] px-5 py-12 text-center uppercase sm:px-8">{[["3+","年设计经验"],["3+","产品设计案例"],["10+","可视化设计案例"]].map(([n,l])=><div key={l} className="space-y-3"><p className="text-[28px] font-medium leading-9 tracking-[2.8px] text-[#141414]">{n}</p><p className="text-xs tracking-[0.48px] text-[#141414]/40">{l}</p></div>)}</div></section>
      <section className="mx-auto flex w-full max-w-[1920px] flex-col gap-16 px-5 py-16 lg:px-9"><div className="flex items-end gap-4"><div className="flex-1 space-y-3 uppercase"><p className="text-xs tracking-[0.48px] text-[#141414]/40">Selected Works</p><h2 className="text-[32px] font-medium leading-10 tracking-[3.2px] text-[#141414]">精选案例</h2></div><ArrowButton>查看全部</ArrowButton></div><div className="grid gap-6 md:grid-cols-2">{works.map((work, i)=><motion.article initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.04}} key={i} className="group space-y-3"><Link to={`/projects/${work.slug}`} className="block"><div className="aspect-[592/333] overflow-hidden rounded-lg bg-[#e6e6e6]"><img src={work.image} alt={`${work.title}项目预览`} className="size-full object-cover transition duration-500 group-hover:scale-105" /></div></Link><div className="space-y-1 px-1 uppercase"><div className="flex gap-2 text-sm leading-[22px]"><Link to={`/projects/${work.slug}`} className="flex-1 text-[#141414] transition hover:text-[#0033ff]">{work.title}</Link><p className="text-xs text-[#141414]/20">2025</p></div><p className="text-xs tracking-[0.48px] text-[#141414]/60">精选案例</p></div></motion.article>)}</div></section>
    </main>
  );
}

function Projects() {
  useDocumentTitle("项目");
  return <main className="w-full pt-[60px]"><section className="mx-auto flex max-w-[1440px] flex-col gap-16 px-5 py-32 lg:px-9"><div className="space-y-3 uppercase"><p className="text-xs tracking-[0.48px] text-[#141414]/40">Selected Works</p><h1 className="text-[32px] font-medium leading-10 tracking-[3.2px] text-[#141414]">精选作品集</h1><p className="text-xs tracking-[0.48px] text-[#141414]/60">以下是我近几年参与的核心项目，涵盖企业级 SaaS、金融科技、设计系统等领域。</p></div><div className="flex flex-col gap-12 lg:gap-16">{works.slice(0,3).map((work,i)=><article key={i} className={`grid gap-6 lg:grid-cols-[1fr_minmax(320px,480px)] lg:gap-8 ${i%2===1?"lg:grid-cols-[minmax(320px,480px)_1fr]":""}`}><Link to={`/projects/${work.slug}`} className={`aspect-[592/333] overflow-hidden rounded-lg bg-[#e6e6e6] ${i%2===1?"lg:order-2":""}`}><img src={work.image} alt={`${work.title}作品集封面`} className="size-full object-cover transition duration-500 hover:scale-105" /></Link><div className="flex flex-col justify-center gap-6 lg:gap-12"><div className="space-y-4 uppercase"><p className="text-xs tracking-[0.48px] text-[#141414]/40">{work.type}</p><div className="space-y-3"><h2 className="text-xl font-medium leading-[22px] text-[#141414]">{work.title}</h2><p className="text-sm tracking-[0.56px] text-[#141414]/60">{work.desc}</p></div><div className="flex gap-4 text-xs tracking-[0.48px] text-[#141414]/40"><span>2025</span><span>{work.role}</span></div></div><ArrowButton to={`/projects/${work.slug}`}>查看详情</ArrowButton></div></article>)}</div></section></main>;
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = works.find(w => w.slug === slug) || works[0];
  useDocumentTitle(project.title);
  const metrics = [["37%", "核心任务耗时下降"], ["4.8", "可用性测试评分"], ["12+", "业务模块重构"]];
  return (
    <main className="w-full pt-[60px]">
      <section className="mx-auto flex max-w-[1440px] flex-col gap-16 px-5 py-32 lg:px-9">
        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(320px,420px)] lg:gap-16">
          <div className="space-y-6 uppercase">
            <Link to="/projects" className="inline-flex items-center text-xs tracking-[0.48px] text-[#141414]/40 transition hover:text-[#141414]">Selected Works / Detail</Link>
            <h1 className="max-w-[760px] text-[40px] font-medium leading-[56px] tracking-[4px] text-[#141414] sm:text-[56px] sm:leading-[72px]">企业级 SaaS 工作台体验升级</h1>
          </div>
          <div className="grid content-end gap-8 text-sm uppercase tracking-[0.56px] text-[#141414]/60">
            <p className="leading-6">围绕复杂权限、多角色协同与高频运营任务，对信息架构、关键路径和组件规范进行系统性重构，让密集型 B 端产品保持清晰、稳定与高效。</p>
            <div className="grid grid-cols-2 gap-y-4 border-y border-black/10 py-6 text-xs tracking-[0.48px]">
              <p className="text-[#141414]/40">YEAR</p><p className="text-[#141414]">2025</p>
              <p className="text-[#141414]/40">ROLE</p><p className="text-[#141414]">{project.role}</p>
              <p className="text-[#141414]/40">TYPE</p><p className="text-[#141414]">{project.type}</p>
            </div>
          </div>
        </div>
        <div className="aspect-[1368/769] overflow-hidden rounded-lg bg-[#e6e6e6]">
          <img src={project.image} alt="企业级 SaaS 工作台详情首屏" className="size-full object-cover" />
        </div>
      </section>

      <section className="bg-[#f8f8f8]">
        <div className="mx-auto grid max-w-[1024px] gap-12 px-5 py-[74px] md:grid-cols-[220px_1fr]">
          <p className="text-xs uppercase tracking-[0.48px] text-[#141414]/40">Overview</p>
          <div className="space-y-6 text-sm leading-6 tracking-[0.56px] text-[#141414]/60">
            <p>项目初期，业务方希望在不改变底层流程的前提下提升一线运营效率。通过访谈、行为路径拆解与页面热区分析，我们发现主要问题集中在入口分散、状态反馈弱、跨模块跳转成本高。</p>
            <p>最终方案以“任务工作台”为中心，将待办、风险、数据和配置入口重新组织，并沉淀为可复用的表格、筛选、详情抽屉与状态组件规范。</p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-[1440px] flex-col gap-12 px-5 py-[74px] lg:px-9">
          <div className="grid gap-6 md:grid-cols-3">
            {metrics.map(([value, label]) => (
              <div key={label} className="rounded-lg bg-[#f7f7f7] px-8 py-10 uppercase">
                <p className="text-[32px] font-medium leading-10 tracking-[3.2px] text-[#141414]">{value}</p>
                <p className="mt-3 text-xs tracking-[0.48px] text-[#141414]/40">{label}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[workB, workC].map((image, index) => (
              <div key={image} className="aspect-[592/333] overflow-hidden rounded-lg bg-[#e6e6e6]">
                <img src={image} alt={`项目详情过程截图 ${index + 1}`} className="size-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/10">
        <div className="mx-auto grid max-w-[1024px] gap-12 px-5 py-[74px] md:grid-cols-[220px_1fr]">
          <p className="text-xs uppercase tracking-[0.48px] text-[#141414]/40">Design Decisions</p>
          <div className="grid gap-8">
            {["以任务优先级替代模块导航，减少用户在系统结构中的迷失。", "将高频筛选沉淀为默认视图，并提供可保存的团队模板。", "使用统一的状态语言连接列表、详情与审批流，降低跨页面理解成本。"].map((item, index) => (
              <div key={item} className="grid gap-4 border-b border-black/10 pb-8 sm:grid-cols-[48px_1fr]">
                <p className="text-xs tracking-[0.48px] text-[#141414]/30">{String(index + 1).padStart(2, "0")}</p>
                <p className="text-sm leading-6 tracking-[0.56px] text-[#141414]/70">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-[1024px] items-center justify-between gap-6 px-5 py-[74px]">
          <ArrowButton to="/projects">返回作品集</ArrowButton>
          <ArrowButton to="/about">了解更多</ArrowButton>
        </div>
      </section>
    </main>
  );
}

function About() {
  useDocumentTitle("关于");
  const skills = ["交互设计","信息架构","设计系统","数据可视化","设计策略"];
  const tools = ["HTML/CSS","Design Tokens","交互设计"];
  return <main className="w-full pt-[60px]"><section className="mx-auto flex max-w-[1024px] flex-col gap-16 px-5 py-32"><div className="space-y-3 uppercase"><p className="text-xs tracking-[0.48px] text-[#141414]/40">About Me</p><h1 className="text-[32px] font-medium leading-10 tracking-[3.2px] text-[#141414]">关于我</h1></div><div className="grid gap-8 md:grid-cols-2"><div className="aspect-[3/4] bg-[#e6e6e6]"><img src={workA} alt="黄渝个人形象" className="size-full object-cover" /></div><div className="flex flex-col gap-12"><div className="space-y-3 uppercase"><h2 className="text-xl font-medium leading-7 text-[#141414]">黄渝</h2><div className="space-y-0 text-sm leading-6 tracking-[0.56px] text-[#141414]/60"><p>你好，我是一名拥有 7 年经验的 B 端产品设计师。目前就职于某头部科技公司，担任高级产品设计师及设计系统负责人。</p><p>我相信好的 B 端设计不仅仅是美观，更重要的是对业务的深度理解和对效率的极致追求。</p><p>在过去的项目中，我积累了企业级 SaaS、金融科技、设计系统、低代码等领域的丰富经验。</p><p>工作之余，我热衷于探索设计与技术的交叉领域，具备一定的前端开发能力。</p></div></div><div className="flex gap-3"><button onClick={() => document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})} className="border border-black/20 px-8 py-2 text-sm font-normal tracking-[0.56px]">立即联系</button><Link to="/projects" className="border border-black/20 px-8 py-2 text-sm font-normal tracking-[0.56px] text-[#585858]/40">查看作品</Link></div></div></div></section><section className="bg-[#f8f8f8]"><div className="mx-auto flex max-w-[1024px] flex-col gap-12 px-5 py-[74px]"><p className="text-xs uppercase tracking-[0.48px] text-[#141414]/40">Experience</p><div className="divide-y divide-black/10"><Resume date="2023 — 至今" org="杭州多算科技有限公司" role="UI/UX 设计师" note="负责企业级 SaaS 产品矩阵的体验设计，主导设计系统建设，服务 2000+ 开发者。负责可视化数据大屏设计等" /><Resume date="2019 — 2023" org="西南大学（211）" role="服装与服饰设计" note="本科" /></div></div></section><section><div className="mx-auto flex max-w-[1024px] flex-col gap-12 px-5 py-[74px]"><p className="text-xs uppercase tracking-[0.48px] text-[#141414]/40">Skills & Tools</p><div className="grid gap-6 md:grid-cols-2"><SkillGroup title="设计能力" items={skills} /><SkillGroup title="工具 & 前端" items={tools} /></div></div></section></main>;
}
function Resume(p:{date:string;org:string;role:string;note:string}){return <div className="grid gap-6 py-8 text-sm uppercase tracking-[0.56px] md:grid-cols-[120px_1fr_1fr_2fr]"><p className="text-[#141414]/40">{p.date}</p><p className="text-[#141414]">{p.org}</p><p className="text-[#141414]/60">{p.role}</p><p className="leading-5 text-[#141414]/60">{p.note}</p></div>}
function SkillGroup({title,items}:{title:string;items:string[]}){return <div className="space-y-6"><h3 className="text-sm font-medium tracking-[0.56px] text-[#141414]">{title}</h3><div className="grid grid-cols-3 gap-3">{items.map(i=><span key={i} className="border border-black/20 px-3 py-2 text-center text-sm font-normal leading-6 tracking-[0.56px] text-[#141414]/60">{i}</span>)}</div></div>}

function Layout({ page }: { page: ReactNode }) { return <div className="min-h-screen bg-white font-sans text-[#141414]"><Header />{page}<Footer /></div>; }
const router = createBrowserRouter([{ path: "/", element: <Layout page={<Home />} /> },{ path: "/projects", element: <Layout page={<Projects />} /> },{ path: "/projects/:slug", element: <Layout page={<ProjectDetail />} /> },{ path: "/about", element: <Layout page={<About />} /> },{ path: "*", element: <Layout page={<Home />} /> }]);
export default function App() { return <RouterProvider router={router} />; }
