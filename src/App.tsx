import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import {
  Brain, Activity, TrendingUp, FileText, Monitor, Server,
  Scan, BarChart3, ChevronDown, ShieldCheck,
  ExternalLink, ArrowRight, Sparkles, Shield, Code2,
} from 'lucide-react';
import ParticleBrain from './components/ParticleBrain';

// ─── Animated Section Wrapper ───
function Section({ children, className = '', id = '' }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// ─── Animated Counter ───
function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = value;
    const duration = 2000;
    const step = Math.max(1, Math.floor(end / (duration / 16)));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ─── Feature Card ───
function FeatureCard({ icon, title, desc, highlight = false }: { icon: React.ReactNode; title: string; desc: string; highlight?: boolean }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className={`p-6 rounded-2xl border transition-all ${
        highlight
          ? 'bg-gradient-to-br from-blue-500/10 to-emerald-500/10 border-blue-500/30 ring-1 ring-blue-500/20'
          : 'bg-white/[0.03] border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.05]'
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
        highlight ? 'bg-blue-500/20 text-blue-400' : 'bg-white/[0.06] text-gray-400'
      }`}>
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
    </motion.div>
  );
}

// ─── Language Selector ───
function LangSelector() {
  const { i18n } = useTranslation();
  const langs = [
    { code: 'en', flag: '🇬🇧' },
    { code: 'es', flag: '🇪🇸' },
    { code: 'de', flag: '🇩🇪' },
  ];
  return (
    <div className="flex items-center gap-1">
      {langs.map((l) => (
        <button
          key={l.code}
          onClick={() => i18n.changeLanguage(l.code)}
          className={`w-8 h-8 rounded-lg text-sm flex items-center justify-center transition-all ${
            i18n.language === l.code ? 'bg-white/10 ring-1 ring-white/20' : 'hover:bg-white/5'
          }`}
        >
          {l.flag}
        </button>
      ))}
    </div>
  );
}

// ─── Main App ───
export default function App() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* ─── Navigation ─── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-brand-950/80 backdrop-blur-xl border-b border-white/[0.06] py-3' : 'py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">MSTool-AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {['features', 'technology', 'compliance', 'research', 'contact'].map((id) => (
              <a key={id} href={`#${id}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                {t(`nav.${id}`)}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <LangSelector />
            <a
              href="https://app.mstool-ai.com"
              target="_blank"
              rel="noopener"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-xl text-sm font-medium text-white transition-all"
            >
              {t('nav.demo')}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Video background — real MRI brain imagery */}
        <video
          autoPlay loop muted playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.3) saturate(1.2)' }}
        >
          <source src="/intro.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay with blue tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/70 via-brand-950/50 to-brand-950" />

        {/* Subtle network animation overlay */}
        <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.4 }}>
          <ParticleBrain />
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-2 mb-8"
          >
            {['iec62304', 'qms', 'magnims', 'hipaa', 'fhir', 'dicomweb'].map((badge) => (
              <span key={badge} className="px-3 py-1 bg-white/[0.04] border border-white/[0.08] rounded-full text-[11px] text-gray-400 font-medium">
                {t(`badges.${badge}`)}
              </span>
            ))}
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-6"
          >
            <span className="gradient-text">{t('hero.title')}</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#contact"
              className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-xl text-white font-semibold flex items-center gap-2 transition-all shadow-lg shadow-blue-500/20"
            >
              {t('hero.cta')}
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://app.mstool-ai.com"
              target="_blank"
              rel="noopener"
              className="px-8 py-3.5 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] rounded-xl text-white font-semibold flex items-center gap-2 transition-all"
            >
              {t('hero.demo')}
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <ChevronDown className="w-6 h-6 text-gray-600 animate-bounce" />
          </motion.div>
        </div>
      </header>

      {/* ─── Problem ─── */}
      <Section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">{t('problem.title')}</h2>
          <p className="text-lg text-gray-400 leading-relaxed">{t('problem.text')}</p>
        </div>
      </Section>

      {/* ─── Features ─── */}
      <Section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">{t('features.title')}</h2>
            <p className="text-lg text-gray-400">{t('features.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <FeatureCard icon={<Scan className="w-5 h-5" />} title={t('features.seg.title')} desc={t('features.seg.desc')} />
            <FeatureCard icon={<BarChart3 className="w-5 h-5" />} title={t('features.vol.title')} desc={t('features.vol.desc')} />
            <FeatureCard icon={<Shield className="w-5 h-5" />} title={t('features.dis.title')} desc={t('features.dis.desc')} />
            <FeatureCard icon={<TrendingUp className="w-5 h-5" />} title={t('features.long.title')} desc={t('features.long.desc')} />
            <FeatureCard icon={<Activity className="w-5 h-5" />} title={t('features.magnims.title')} desc={t('features.magnims.desc')} />
            <FeatureCard icon={<FileText className="w-5 h-5" />} title={t('features.report.title')} desc={t('features.report.desc')} />
            <FeatureCard icon={<Monitor className="w-5 h-5" />} title={t('features.viewer.title')} desc={t('features.viewer.desc')} />
            <FeatureCard icon={<Server className="w-5 h-5" />} title={t('features.pacs.title')} desc={t('features.pacs.desc')} />
            <FeatureCard icon={<Sparkles className="w-5 h-5" />} title={t('features.cvs.title')} desc={t('features.cvs.desc')} highlight />
          </div>
        </div>
      </Section>

      {/* ─── Metrics ─── */}
      <Section className="py-24 px-6 bg-gradient-to-b from-transparent via-blue-500/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-white text-center mb-16">{t('metrics.title')}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { value: 84000, label: t('metrics.loc'), suffix: '+' },
              { value: 104, label: t('metrics.endpoints'), suffix: '' },
              { value: 33, label: t('metrics.structures'), suffix: '' },
              { value: 33, label: t('metrics.regDocs'), suffix: '+' },
              { value: 35, label: t('metrics.tests'), suffix: '+' },
              { value: 97, label: t('metrics.compliance'), suffix: '%' },
            ].map((m, i) => (
              <div key={i} className="text-center p-5 bg-white/[0.02] border border-white/[0.06] rounded-2xl">
                <div className="text-3xl font-bold gradient-text mb-1">
                  <Counter value={m.value} suffix={m.suffix} />
                </div>
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── Technology ─── */}
      <Section id="technology" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">{t('tech.title')}</h2>
            <p className="text-lg text-gray-400">{t('tech.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Frontend */}
            <div className="p-6 bg-white/[0.02] border border-white/[0.06] rounded-2xl">
              <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4">Frontend</h3>
              <div className="space-y-3">
                {[
                  'React 18 + TypeScript 5.6',
                  'NiiVue 0.67 (WebGL2 Volume Rendering)',
                  'Zustand + TanStack React Query',
                  'Tailwind CSS 3.4 + Framer Motion',
                  'ONNX Runtime Web (Edge AI)',
                  'WebAuthn / Passkeys (FIDO2)',
                  'i18next (EN / ES / DE)',
                ].map((tech, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {tech}
                  </div>
                ))}
              </div>
            </div>
            {/* Backend */}
            <div className="p-6 bg-white/[0.02] border border-white/[0.06] rounded-2xl">
              <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-4">Backend</h3>
              <div className="space-y-3">
                {[
                  'FastAPI 0.115 + Python 3.11',
                  'nibabel + SimpleITK + SciPy',
                  'SynthSeg (FreeSurfer) via Vertex AI',
                  'Claude API (Clinical Reports)',
                  'DICOMweb (QIDO-RS / WADO-RS)',
                  'DICOM-SEG + HL7 FHIR R4',
                  'Firestore + Cloud Storage + Redis',
                ].map((tech, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ─── Compliance & QMS ─── */}
      <Section id="compliance" className="py-24 px-6 bg-gradient-to-b from-transparent via-emerald-500/[0.03] to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-medium mb-6">
              <Shield className="w-3.5 h-3.5" />
              IEC 62304 CLASS C — HIGHEST SAFETY CLASSIFICATION
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">{t('compliance.title')}</h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">{t('compliance.subtitle')}</p>
          </div>

          <p className="text-center text-gray-500 max-w-3xl mx-auto mb-12 text-sm leading-relaxed">
            {t('compliance.desc')}
          </p>

          {/* Live Scores */}
          <div className="mb-12">
            <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">{t('compliance.scores')}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                { label: t('compliance.iec'), score: 97.1, color: 'from-blue-500 to-blue-400' },
                { label: t('compliance.iso'), score: 96.3, color: 'from-purple-500 to-purple-400' },
                { label: t('compliance.cyber'), score: 93.9, color: 'from-emerald-500 to-emerald-400' },
                { label: t('compliance.cemark'), score: 96.6, color: 'from-amber-500 to-amber-400' },
              ].map((s) => (
                <div key={s.label} className="p-5 bg-white/[0.03] border border-white/[0.06] rounded-2xl text-center">
                  <div className={`text-3xl font-bold bg-gradient-to-r ${s.color} bg-clip-text text-transparent`}>
                    {s.score}%
                  </div>
                  <div className="text-xs text-gray-500 mt-1 font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* QMS Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
            <FeatureCard icon={<ShieldCheck className="w-5 h-5" />} title={t('compliance.feat1.title')} desc={t('compliance.feat1.desc')} highlight />
            <FeatureCard icon={<Sparkles className="w-5 h-5" />} title={t('compliance.feat2.title')} desc={t('compliance.feat2.desc')} />
            <FeatureCard icon={<Activity className="w-5 h-5" />} title={t('compliance.feat3.title')} desc={t('compliance.feat3.desc')} />
            <FeatureCard icon={<Shield className="w-5 h-5" />} title={t('compliance.feat4.title')} desc={t('compliance.feat4.desc')} />
          </div>

          {/* Standards */}
          <div className="max-w-3xl mx-auto">
            <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">{t('compliance.standards')}</h3>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {[
                'IEC 62304:2006+A1:2015',
                'ISO 13485:2016',
                'ISO 14971:2019',
                'IEC 81001-5-1:2021',
                'EU MDR 2017/745',
                'EU AI Act 2024/1689',
              ].map((std) => (
                <span key={std} className="px-4 py-2 bg-white/[0.04] border border-white/[0.08] rounded-xl text-xs text-gray-400 font-mono">
                  {std}
                </span>
              ))}
            </div>
          </div>

          {/* QMS CTA */}
          <div className="text-center mt-10">
            <a
              href="https://mstool-ai-qms.web.app"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 rounded-xl text-emerald-400 font-medium text-sm transition-all"
            >
              {t('compliance.qmsLink')}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </Section>

      {/* ─── Research ─── */}
      <Section id="research" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">{t('research.title')}</h2>
            <p className="text-lg text-gray-400">{t('research.subtitle')}</p>
          </div>
          <div className="space-y-4">
            {[
              { num: 1, text: 'Montalban, X., et al. (2025). "Revised McDonald criteria for the diagnosis of multiple sclerosis." Lancet Neurology, 24(10), 850-865.' },
              { num: 2, text: 'Barkhof, F., et al. (2025). "MAGNIMS-CMSC-NAIMS 2024 consensus guidelines on the use of MRI in patients with multiple sclerosis." Lancet Neurology, 24(10), 866-879.' },
              { num: 3, text: 'Wiltgen, T., et al. (2024). "LST-AI: A deep learning ensemble for accurate MS lesion segmentation." NeuroImage: Clinical, 42, 103611.' },
              { num: 4, text: 'Billot, B., et al. (2023). "SynthSeg: Segmentation of brain MRI scans of any contrast and resolution without retraining." Medical Image Analysis, 86, 102789.' },
              { num: 5, text: 'Fischl, B. (2012). "FreeSurfer." NeuroImage, 62(2), 774-781.' },
            ].map((ref) => (
              <div key={ref.num} className="flex gap-4 p-4 bg-white/[0.02] border border-white/[0.06] rounded-xl">
                <span className="text-xs text-blue-400 font-mono font-bold mt-0.5">[{ref.num}]</span>
                <p className="text-sm text-gray-400 leading-relaxed">{ref.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── CTA ─── */}
      <Section id="contact" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="p-12 bg-gradient-to-br from-blue-500/[0.08] to-emerald-500/[0.05] border border-white/[0.08] rounded-3xl">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">{t('cta.title')}</h2>
            <p className="text-lg text-gray-400 mb-8">{t('cta.subtitle')}</p>
            <a
              href="mailto:contact@mstool-ai.com"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-xl text-white font-semibold transition-all shadow-lg shadow-blue-500/20"
            >
              {t('cta.button')}
              <ArrowRight className="w-4 h-4" />
            </a>
            <p className="text-sm text-gray-500 mt-4">
              {t('cta.email')} <a href="mailto:contact@mstool-ai.com" className="text-blue-400 hover:underline">contact@mstool-ai.com</a>
            </p>
          </div>
        </div>
      </Section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-white/[0.06] py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">MSTool-AI</span>
            </div>
            <p className="text-sm text-gray-500 mb-4">{t('footer.tagline')}</p>
            <p className="text-xs text-gray-600">{t('footer.disclaimer')}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-400 mb-4">{t('footer.links')}</h4>
            <div className="space-y-2">
              <a href="https://github.com/nicolasbonilla/medical-imaging-viewer" target="_blank" rel="noopener" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors">
                <Code2 className="w-3.5 h-3.5" /> {t('footer.github')}
              </a>
              <a href="https://app.mstool-ai.com" target="_blank" rel="noopener" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors">
                <ExternalLink className="w-3.5 h-3.5" /> {t('footer.live')}
              </a>
              <a href="https://mstool-ai-qms.web.app" target="_blank" rel="noopener" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors">
                <ShieldCheck className="w-3.5 h-3.5" /> {t('footer.qms')}
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-400 mb-4">{t('footer.legal')}</h4>
            <div className="space-y-2">
              <p className="text-sm text-gray-500">{t('footer.privacy')}</p>
              <p className="text-sm text-gray-500">{t('footer.terms')}</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/[0.04] text-center">
          <p className="text-xs text-gray-600">&copy; {new Date().getFullYear()} MSTool-AI. IEC 62304 Class C | AI-Powered QMS | Built with React, FastAPI, NiiVue, Claude API.</p>
        </div>
      </footer>
    </div>
  );
}
