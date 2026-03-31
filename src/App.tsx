/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Download, 
  Search, 
  Calendar, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronDown, 
  ChevronUp,
  Menu,
  X,
  Globe,
  MessageSquare,
  Zap,
  Shield,
  Rocket,
  BarChart3,
  Lightbulb,
  Cpu,
  GraduationCap,
  Database,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Page = 'home' | 'services' | 'blog' | 'resources' | 'contact';

// --- Components ---

const Navbar = ({ activePage, setActivePage }: { activePage: Page, setActivePage: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string, id: Page }[] = [
    { label: '首頁', id: 'home' },
    { label: '營業項目', id: 'services' },
    { label: '部落格', id: 'blog' },
    { label: '資源庫', id: 'resources' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav shadow-sm shadow-amber-900/5 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="text-xl font-headline font-bold tracking-tighter text-zinc-900 cursor-pointer"
          onClick={() => setActivePage('home')}
        >
          星方向 AI
        </div>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActivePage(link.id)}
              className={`font-headline text-sm tracking-tight transition-colors hover:text-primary-container ${
                activePage === link.id ? 'text-primary font-semibold border-b-2 border-primary-container' : 'text-zinc-600'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActivePage('contact')}
            className="hidden md:block ember-gradient text-white px-6 py-2 rounded-xl text-sm font-semibold transition-all active:scale-95"
          >
            聯絡我們
          </button>
          <button 
            className="md:hidden text-zinc-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-zinc-100 p-6 md:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setActivePage(link.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left font-headline text-lg ${activePage === link.id ? 'text-primary font-bold' : 'text-zinc-600'}`}
                >
                  {link.label}
                </button>
              ))}
              <button 
                onClick={() => {
                  setActivePage('contact');
                  setIsMobileMenuOpen(false);
                }}
                className="ember-gradient text-white px-6 py-3 rounded-xl font-bold text-center"
              >
                聯絡我們
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="w-full py-12 px-6 border-t border-zinc-200/50 bg-zinc-50">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
      <div className="flex flex-col items-center md:items-start gap-2">
        <div className="font-headline font-bold text-zinc-900 text-lg">星方向 AI</div>
        <div className="font-body text-xs text-zinc-500">© 2024 星方向 AI. All rights reserved.</div>
      </div>
      <div className="flex items-center space-x-8">
        <a href="#" className="text-xs text-zinc-500 hover:text-zinc-900 transition-all hover:underline">隱私政策</a>
        <a href="#" className="text-xs text-zinc-500 hover:text-zinc-900 transition-all hover:underline">服務條款</a>
        <a href="#" className="text-xs text-zinc-500 hover:text-zinc-900 transition-all hover:underline">法律聲明</a>
      </div>
      <div className="flex items-center gap-4">
        <a href="#" className="text-zinc-400 hover:text-primary transition-colors"><Globe size={20} /></a>
        <a href="#" className="text-zinc-400 hover:text-primary transition-colors"><MessageSquare size={20} /></a>
        <a href="#" className="text-zinc-400 hover:text-primary transition-colors"><Mail size={20} /></a>
      </div>
    </div>
  </footer>
);

// --- Page Content ---

const stats = [
  { value: '100+', label: '企業導入案例' },
  { value: '40%', label: '平均效率提升' },
  { value: '4週', label: '快速部署週期' },
  { value: '5', label: '亞太核心產業' },
];

const HomePage = ({ setActivePage }: { setActivePage: (p: Page) => void }) => (
  <div>
    {/* ── Hero：全寬深色置中 ── */}
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden bg-zinc-950">
      {/* 背景光暈 */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-orange-600/10 blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-4xl mx-auto"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-bold tracking-widest uppercase mb-8">
          <Zap size={12} fill="currentColor" /> AI 戰略轉型夥伴
        </span>

        <h1 className="font-headline text-6xl lg:text-8xl font-bold tracking-tighter leading-none mb-8 text-white">
          釋放 AI 的<br />
          <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">無限潛能</span>
        </h1>

        <p className="text-zinc-400 text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
          我們不只是技術提供者，更是您的戰略轉型夥伴。透過量身定制的 AI 解決方案，協助企業從繁瑣流程中解放，專注於真正的創新與價值創造。
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => setActivePage('services')}
            className="ember-gradient text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-amber-900/30 hover:scale-105 transition-transform"
          >
            開始轉型之旅
          </button>
          <button
            onClick={() => setActivePage('blog')}
            className="px-8 py-4 rounded-xl font-bold border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white transition-all"
          >
            查看成功案例 <ArrowRight className="inline ml-1" size={16} />
          </button>
        </div>
      </motion.div>

      {/* 統計數字列 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative z-10 w-full max-w-4xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800/50 rounded-2xl overflow-hidden border border-zinc-800"
      >
        {stats.map((s, i) => (
          <div key={i} className="bg-zinc-900/80 px-6 py-6 text-center">
            <div className="text-3xl font-headline font-bold text-amber-400">{s.value}</div>
            <div className="text-zinc-500 text-xs mt-1 tracking-wide">{s.label}</div>
          </div>
        ))}
      </motion.div>

      {/* 滾動提示 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600 animate-bounce">
        <ChevronDown size={20} />
      </div>
    </section>

    {/* ── Bento Grid 服務 ── */}
    <section className="px-6 py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <h2 className="font-headline text-4xl lg:text-5xl font-bold tracking-tighter mb-4">核心服務模塊</h2>
          <p className="text-zinc-500 text-lg max-w-xl">從底層架構到頂層戰略，全方位 AI 落地服務助您構建未來競爭力。</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 大卡：AI 戰略 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            whileHover={{ y: -4 }}
            className="md:col-span-2 bg-zinc-900 text-white p-10 rounded-3xl flex flex-col justify-between min-h-[280px] cursor-default"
          >
            <BarChart3 className="text-amber-400" size={40} />
            <div>
              <h3 className="font-headline text-2xl font-bold mb-3">AI 戰略與諮詢</h3>
              <p className="text-zinc-400 leading-relaxed">診斷企業痛點，量身定制 AI 路線圖，確保技術投資轉化為具體的商業成長與成本節約。</p>
            </div>
          </motion.div>

          {/* 小卡：數據基礎 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="bg-amber-50 border border-amber-100 p-10 rounded-3xl flex flex-col justify-between min-h-[280px] cursor-default"
          >
            <Database className="text-amber-600" size={40} />
            <div>
              <h3 className="font-headline text-xl font-bold mb-2">數據基礎設施</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">優化數據治理與存儲架構，為 AI 模型提供乾淨、高效的動力來源。</p>
            </div>
          </motion.div>

          {/* 小卡：企業培訓 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            whileHover={{ y: -4 }}
            className="bg-white border border-zinc-200 p-10 rounded-3xl flex flex-col justify-between min-h-[260px] cursor-default shadow-sm"
          >
            <GraduationCap className="text-zinc-700" size={40} />
            <div>
              <h3 className="font-headline text-xl font-bold mb-2">企業 AI 培訓</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">從 Prompt Engineering 到 AI 工作流管理，提升全員 AI 素養。</p>
            </div>
          </motion.div>

          {/* 大卡：定制工具 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="md:col-span-2 ember-gradient text-white p-10 rounded-3xl flex flex-col justify-between min-h-[260px] cursor-default"
          >
            <Cpu size={40} className="opacity-90" />
            <div>
              <h3 className="font-headline text-2xl font-bold mb-3">定制化工具開發</h3>
              <p className="text-white/80 leading-relaxed">開發專屬 LLM 應用、自動化工作流與 RAG 知識庫系統，讓 AI 真正契合您的業務邏輯。</p>
              <button
                onClick={() => setActivePage('services')}
                className="mt-6 inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 transition-colors px-5 py-2.5 rounded-xl font-bold text-sm"
              >
                瞭解更多 <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  </div>
);

const ServicesPage = () => (
  <div className="space-y-24 py-20 px-6 max-w-7xl mx-auto">
    <header className="text-center max-w-3xl mx-auto">
      <h1 className="font-headline text-5xl font-bold tracking-tighter mb-6">為什麼選擇星方向？</h1>
      <div className="w-20 h-1.5 ember-gradient mx-auto rounded-full mb-8"></div>
      <p className="text-on-surface-variant text-lg">全方位的 AI 賦能路徑，從顧問到開發的一站式服務</p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-surface-container-lowest p-10 rounded-3xl shadow-sm border border-outline-variant/10 flex flex-col justify-between hover:shadow-md transition-all">
        <div className="space-y-4">
          <Zap className="text-primary" size={48} />
          <h3 className="text-2xl font-bold">深度產業洞察</h3>
          <p className="text-on-surface-variant leading-relaxed text-lg">
            我們不僅提供技術，更理解您的業務流程。星方向團隊結合 AI 科學家與資深顧問，為不同規模企業量身打造具備「實戰價值」的落地方案。
          </p>
        </div>
        <div className="mt-8 flex gap-4">
          {['零售專屬', '製造優化', '金融合規'].map(tag => (
            <span key={tag} className="px-4 py-2 bg-amber-50 rounded-full text-xs font-bold text-amber-900">{tag}</span>
          ))}
        </div>
      </div>
      <div className="bg-primary text-white p-10 rounded-3xl flex flex-col justify-center items-center text-center space-y-6">
        <CheckCircle2 size={64} />
        <h3 className="text-5xl font-headline font-bold">100+</h3>
        <p className="opacity-80">成功導入案例，橫跨亞太區五大核心產業</p>
      </div>
      {[
        { icon: Shield, title: '安全與合規', desc: '採用企業級加密技術，確保 AI 模型在安全的私有雲環境運行。' },
        { icon: Rocket, title: '快速部署', desc: '獨家開發的快速接入架構，將傳統 6 個月的開發週期縮短至 4 週。' },
        { icon: BarChart3, title: '數據驅動決策', desc: '將非結構化數據轉化為可視化見解，助您精準掌握市場脈動。' },
      ].map((item, i) => (
        <div key={i} className="bg-surface-container-lowest p-10 rounded-3xl shadow-sm border border-outline-variant/10 hover:shadow-md transition-all">
          <item.icon className="text-primary mb-4" size={40} />
          <h3 className="text-xl font-bold mb-2">{item.title}</h3>
          <p className="text-on-surface-variant">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

const BlogPage = () => (
  <div className="py-20 px-6 max-w-7xl mx-auto space-y-16">
    <section className="relative overflow-hidden rounded-3xl bg-surface-container-low group">
      <div className="grid md:grid-cols-2 items-center min-h-[500px]">
        <div className="p-8 md:p-16 z-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-container/20 text-primary font-bold text-xs tracking-widest uppercase mb-6">Featured Insight</span>
          <h1 className="text-4xl md:text-6xl font-headline font-bold leading-tight text-on-surface mb-6 tracking-tighter">
            生成式 AI <br />如何重塑企業的核心競爭力
          </h1>
          <p className="text-on-surface-variant text-lg max-w-xl mb-8 leading-relaxed">
            從自動化流程到創造性決策，我們深入探討 2024 年企業如何利用大型語言模型實現跨越式成長。
          </p>
          <button className="ember-gradient text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity">
            閱讀全文 <ArrowRight size={18} />
          </button>
        </div>
        <div className="relative h-full min-h-[300px] overflow-hidden">
          <img 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://picsum.photos/seed/blog-hero/800/600" 
            alt="Blog Hero"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-low via-transparent to-transparent"></div>
        </div>
      </div>
    </section>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { title: '如何構建私有化的企業知識庫？', desc: '數據安全是企業引入 AI 的首要考量。本文詳細拆解如何利用 RAG 技術打造專屬 AI 助理。', tag: '技術指南' },
        { title: '邊緣運算的崛起：AI 不再只在雲端', desc: '隨着晶片技術突破，離線 AI 正在改變物聯網與智慧製造。', tag: 'AI趨勢' },
        { title: '案例分享：零售業如何減少 30% 庫存壓損', desc: '看某知名連鎖超市如何透過時序分析模型優化供應鏈。', tag: '落地案例' },
      ].map((post, i) => (
        <article key={i} className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/10 hover:shadow-xl transition-all group">
          <div className="aspect-video rounded-2xl overflow-hidden mb-6">
            <img src={`https://picsum.photos/seed/post-${i}/600/400`} alt="Post" className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
          </div>
          <span className="text-primary font-bold text-xs uppercase tracking-widest mb-3 block">{post.tag}</span>
          <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
          <p className="text-on-surface-variant text-sm mb-6">{post.desc}</p>
          <button className="text-primary font-bold text-sm flex items-center gap-1">
            閱讀更多 <ArrowRight size={16} />
          </button>
        </article>
      ))}
    </div>
  </div>
);

const ResourcesPage = () => (
  <div className="py-20 px-6 max-w-7xl mx-auto space-y-16">
    <header className="max-w-3xl">
      <h1 className="font-headline text-5xl font-bold tracking-tighter mb-6 text-on-surface">
        智慧洞察 <span className="text-primary-container">資源庫</span>
      </h1>
      <p className="text-lg text-on-surface-variant leading-relaxed">
        探索最新的 AI 白皮書、行業趨勢報告與實施指南。
      </p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { title: '2024 AI 全面實施指南', type: '白皮書', size: '12MB' },
        { title: '金融業 AI 轉型白皮書', type: '行業報告', size: '8MB' },
        { title: 'LLM 模型微調最佳實踐', type: '技術指南', size: '15MB' },
      ].map((res, i) => (
        <div key={i} className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 flex flex-col justify-between hover:border-primary-container transition-all">
          <div>
            <span className="px-3 py-1 bg-amber-50 text-primary text-xs font-bold rounded-full mb-4 inline-block">{res.type}</span>
            <h3 className="text-xl font-bold mb-4">{res.title}</h3>
          </div>
          <div className="flex items-center justify-between mt-8">
            <span className="text-xs text-on-surface-variant font-medium">{res.size} • PDF</span>
            <button className="p-3 bg-primary-container rounded-full text-on-primary-container hover:scale-110 transition-transform">
              <Download size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ContactPage = () => (
  <div className="py-20 px-6 max-w-7xl mx-auto">
    <div className="grid lg:grid-cols-2 gap-16 items-start">
      <div>
        <h1 className="font-headline text-5xl font-bold tracking-tighter mb-8">開啟您的智慧未來</h1>
        <p className="text-lg text-on-surface-variant mb-12">無論您是有技術疑問，或是尋求深度合作，我們的專家團隊隨時準備為您服務。</p>
        
        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-primary shrink-0">
              <MapPin size={24} />
            </div>
            <div>
              <h4 className="font-bold mb-1">辦公地點</h4>
              <p className="text-on-surface-variant">台北市信義區信義路五段 7 號<br />台北 101 大樓 88 樓</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-primary shrink-0">
              <Mail size={24} />
            </div>
            <div>
              <h4 className="font-bold mb-1">電子信箱</h4>
              <p className="text-on-surface-variant">hello@stellar-ai.tw</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-surface-container-lowest p-8 md:p-12 rounded-3xl shadow-xl border border-outline-variant/10">
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold ml-1">姓名</label>
              <input type="text" className="w-full bg-surface-container-low rounded-xl p-4 outline-none focus:ring-2 focus:ring-primary-container" placeholder="您的姓名" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold ml-1">電子郵件</label>
              <input type="email" className="w-full bg-surface-container-low rounded-xl p-4 outline-none focus:ring-2 focus:ring-primary-container" placeholder="example@email.com" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold ml-1">需求描述</label>
            <textarea rows={4} className="w-full bg-surface-container-low rounded-xl p-4 outline-none focus:ring-2 focus:ring-primary-container" placeholder="請描述您的專案需求..."></textarea>
          </div>
          <button className="w-full ember-gradient text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:brightness-110 transition-all">
            提交諮詢需求
          </button>
        </form>
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activePage === 'home' && <HomePage setActivePage={setActivePage} />}
            {activePage === 'services' && <ServicesPage />}
            {activePage === 'blog' && <BlogPage />}
            {activePage === 'resources' && <ResourcesPage />}
            {activePage === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
