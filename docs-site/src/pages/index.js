import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import { Icons } from '../icon/icons';
import features from '../data/features.json';
import '../css/Styles.css';

const FEATURE_ROUTES = {
  'mono-editor': '/docs/mono-editor/',
  'mono-browser': '/docs/api/window/browser',
  'git-workbench': '/docs/api/git',
  'lsp-engine': '/docs/build/lsp-extension',
  'termis-terminal-switch': '/docs/api/terminal-switch',
  'themes-and-icons': '/docs/build/file-icon-theme',
  l10n: '/docs/build/localization',
  'msce-cli': '/docs/build/build-package-publish',
};

// ─── Scroll Reveal Wrapper ───────────────────────────────────────────────────
function Reveal({ children, delay = 0, direction = 'up' }) {
  const ref = useRef(null);

  useEffect(() => {
    const currentRef = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      { root: null, rootMargin: '0px', threshold: 0.12 }
    );

    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div ref={ref} className={`ms-reveal-${direction}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

// ─── 3D Tilt Card Wrapper ────────────────────────────────────────────────────
function TiltCard({ children, className, style }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
    };

    const handleMouseLeave = () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={cardRef} className={clsx('ms-tilt-card', className)} style={style}>
      <div className="ms-tilt-glow" />
      {children}
    </div>
  );
}

// ─── Hero with Advanced Parallax ─────────────────────────────────────────────
function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  const logoUrl = useBaseUrl('/img/mono-logo.png');
  const heroRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY < 1000 && heroRef.current) {
            heroRef.current.style.setProperty('--scroll-offset', `${window.scrollY}px`);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 18;
      heroRef.current.style.setProperty('--mouse-shift-x', `${x}px`);
      heroRef.current.style.setProperty('--mouse-shift-y', `${y}px`);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <header className="ms-hero" ref={heroRef}>
      <div className="ms-hero-bg">
        <div className="ms-hero-grid parallax-layer-1" />
        <div className="ms-hero-glow1 parallax-layer-2" />
        <div className="ms-hero-glow2 parallax-layer-3" />
      </div>

      <div className="ms-hero-inner parallax-layer-content">
        <Reveal delay={0.05}>
          <div className="ms-eyebrow">
            {Icons.zap}
            <span>Mono Editor + Extension SDK v2</span>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <img src={logoUrl} alt="Mono Studio" className="ms-hero-logo ms-float" />
          <h1 className="ms-hero-title">
            <span className="ms-grad">{siteConfig.title}</span>
          </h1>
          <p className="ms-hero-sub">{siteConfig.tagline}</p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="ms-ctas">
            <Link to="/docs/mono-studio/quick-start" className="ms-btn-primary">
              Use Mono Studio {Icons.arrowRight}
            </Link>
            <Link to="/docs/build/hello-world" className="ms-btn-outline">
              Build an Extension
            </Link>
            <Link to="/store" className="ms-btn-outline">
              Extension Store
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="ms-badges" style={{ marginTop: 28, marginBottom: 0 }}>
            <a href="https://github.com/monostudio-in/mscode" className="ms-badge" target="_blank" rel="noopener noreferrer">
              {Icons.github} monostudio-in/mscode
            </a>
            <a href="https://t.me/monostudio_in" className="ms-badge" target="_blank" rel="noopener noreferrer">
              {Icons.telegram} Telegram Community
            </a>
            <Link to="/docs/api/" className="ms-badge">
              {Icons.code} API Reference
            </Link>
          </div>
        </Reveal>
      </div>
    </header>
  );
}

// ─── Mono Studio PNG Visual Showcase + IDE Mockup ───────────────────────────
function IDEMockup() {
  const showcaseUrl = useBaseUrl('/img/mono-studio-showcase.png');
  const [activeLine, setActiveLine] = useState(0);
  const codeLines = [
    { no: '1', content: <span className="c-cm">// Mono Studio Extension API (@mscode/api)</span> },
    { no: '2', content: <></> },
    { no: '3', content: <><span className="c-kw">import</span><span className="c-tx"> * </span><span className="c-kw">as</span><span className="c-tx"> mscode </span><span className="c-kw">from</span><span className="c-str"> '@mscode/api'</span><span className="c-tx">;</span></> },
    { no: '4', content: <></> },
    { no: '5', content: <><span className="c-kw">export function</span><span className="c-fn"> activate</span><span className="c-tx">(context: mscode.ExtensionContext) {'{'}</span></> },
    { no: '6', content: <><span className="c-tx">{'  '}mscode.</span><span className="c-var">commands</span><span className="c-tx">.</span><span className="c-fn">registerCommand</span><span className="c-tx">(</span><span className="c-str">'hello.preview'</span><span className="c-tx">, () {'=> {'}</span></> },
    { no: '7', content: <><span className="c-tx">{'    '}mscode.</span><span className="c-var">window</span><span className="c-tx">.</span><span className="c-var">browser</span><span className="c-tx">.</span><span className="c-fn">open</span><span className="c-tx">(</span><span className="c-str">'http://127.0.0.1:8000'</span><span className="c-tx">, {'{'}</span></> },
    { no: '8', content: <><span className="c-tx">{'      '}title: </span><span className="c-str">'Local Preview'</span><span className="c-tx">, location: </span><span className="c-str">'tab'</span></> },
    { no: '9', content: <><span className="c-tx">{'    '});</span></> },
    { no: '10', content: <><span className="c-tx">{'  '});</span></> },
    { no: '11', content: <><span className="c-tx">{'}'}</span></> },
  ];

  useEffect(() => {
    const id = setInterval(() => setActiveLine((l) => (l + 1) % codeLines.length), 1500);
    return () => clearInterval(id);
  }, [codeLines.length]);

  return (
    <Reveal delay={0.15} direction="up">
      <div className="ms-mockup-section">
        <div className="ms-visual-banner">
          <img
            src={showcaseUrl}
            alt="Mono Studio obsidian architecture and extension workspace"
            className="ms-visual-banner-img"
            loading="lazy"
          />
        </div>
        <div className="ms-mockup-frame">
          <div className="ms-titlebar">
            <div className="ms-titlebar-dots">
              <div className="ms-dot" style={{ background: '#ff5f57' }} />
              <div className="ms-dot" style={{ background: '#febc2e' }} />
              <div className="ms-dot" style={{ background: '#28c840' }} />
            </div>
            <div className="ms-titlebar-title">src/extension.ts — Mono Editor</div>
            <div className="ms-titlebar-badge">TypeScript</div>
          </div>
          <div className="ms-editor-body">
            <div className="ms-sidebar-mini">
              <div className="ms-file-tree">
                {[
                  { name: 'extension.ts', color: '#3b82f6', active: true },
                  { name: 'manifest.json', color: '#f59e0b', active: false },
                  { name: 'file-icons.json', color: '#38bdf8', active: false },
                  { name: 'package.json', color: '#10b981', active: false },
                  { name: 'README.md', color: '#94a3b8', active: false },
                ].map((f) => (
                  <div key={f.name} className={`ms-file-item ${f.active ? 'active' : ''}`}>
                    <div className="ms-file-dot" style={{ background: f.color }} />
                    {f.name}
                  </div>
                ))}
              </div>
            </div>
            <div className="ms-code-area">
              {codeLines.map((line, i) => (
                <div
                  key={line.no}
                  className="ms-code-line"
                  style={{
                    background: i === activeLine ? 'rgba(59,130,246,0.12)' : 'transparent',
                    boxShadow: i === activeLine ? 'inset 2px 0 0 #3b82f6' : 'none',
                    borderRadius: '0 4px 4px 0',
                    transition: 'all 0.25s ease',
                  }}
                >
                  <span className="ms-line-no">{line.no}</span>
                  <span>{line.content}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

// ─── New & Main Features Showcase ────────────────────────────────────────────
function NewFeaturesSection() {
  return (
    <section className="ms-section" id="features">
      <Reveal>
        <div className="ms-section-label">{Icons.star} New & Main Features</div>
        <h2 className="ms-section-title">Everything shipped in Mono Studio.</h2>
        <p className="ms-section-sub">
          From the custom canvas-rendered Mono Editor to Mono Browser, Git workbench, Termis PTY, and the typed MSCE extension workflow.
        </p>
      </Reveal>

      <div className="ms-features-grid">
        {features.map((feat, idx) => (
          <Reveal delay={Math.min(idx * 0.05, 0.25)} key={feat.id}>
            <Link to={FEATURE_ROUTES[feat.id] || '/docs/mono-studio/'} className="ms-feat-link-card">
              <div>
                <div className="ms-feat-cat">{feat.category}</div>
                <h3 className="ms-feat-title">{feat.title}</h3>
                <p className="ms-feat-desc">{feat.summary}</p>
              </div>
              <span className="ms-feat-cta">Explore docs {Icons.arrowRight}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ─── Bento Architecture Grid ─────────────────────────────────────────────────
function BentoFeatures() {
  return (
    <section className="ms-section">
      <Reveal>
        <div className="ms-section-label">{Icons.zap} Core Engine</div>
        <h2 className="ms-section-title">Built for power.<br />Designed for mobile.</h2>
        <p className="ms-section-sub">
          Every workflow a developer expects — reimagined around touch-first ergonomics and a fast mobile runtime.
        </p>
      </Reveal>

      <div className="ms-bento">
        {/* Mono Editor — span 2 */}
        <Reveal delay={0.05}>
          <TiltCard className="ms-bento-card span2" style={{ '--glow-color': 'rgba(99, 102, 241, 0.14)' }}>
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '220px' }}>
                <div className="ms-bento-icon" style={{ background: 'rgba(99, 102, 241, 0.12)', color: 'var(--ms-accent-indigo)' }}>
                  {Icons.code}
                </div>
                <div className="ms-bento-title">Mono Editor. Mobile First.</div>
                <p className="ms-bento-desc">
                  Our canvas-rendered editor engine built in-house for smooth scrolling on large files and mobile touchscreens. Ships with multi-cursor editing, code folding, diagnostics underlines, inline completions, sticky headers, diff views, and VS Code theme compatibility.
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="ms-bento-tag">{Icons.check} Canvas Rendered</span>
                  <span className="ms-bento-tag">{Icons.check} Diff Support</span>
                  <span className="ms-bento-tag">{Icons.check} Touch Optimized</span>
                </div>
              </div>

              <div style={{ flex: 1, minWidth: '240px' }} className="ms-terminal-mini">
                <div style={{ display: 'flex', gap: '8px', padding: '4px 8px', background: 'var(--ms-bg-activity)', borderBottom: '1px solid var(--ms-border)', borderRadius: '6px 6px 0 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--ms-green)' }}>
                    MonoEditor.ts
                  </div>
                </div>
                <div style={{ padding: '10px', fontSize: '12px', fontFamily: 'var(--ms-mono)', lineHeight: '1.6' }}>
                  <div><span style={{ color: 'var(--ms-pink)' }}>import</span> {'{'} <span style={{ color: 'var(--ms-green)' }}>MonoEditor</span> {'}'} <span style={{ color: 'var(--ms-pink)' }}>from</span> <span style={{ color: 'var(--ms-amber)' }}>'@monostudio/editor'</span></div>
                  <div style={{ color: 'var(--ms-comment)' }}>// Smooth touch scrolling + diagnostics</div>
                  <div><span style={{ color: 'var(--ms-accent)' }}>editor</span>.<span style={{ color: 'var(--ms-green)' }}>setStickyHeaders</span>(true)</div>
                  <div><span style={{ color: 'var(--ms-accent)' }}>editor</span>.<span style={{ color: 'var(--ms-green)' }}>revealLine</span>(142)<span className="ms-prompt ms-blink">_</span></div>
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>

        {/* Terminal */}
        <Reveal delay={0.1}>
          <TiltCard className="ms-bento-card" style={{ '--glow-color': 'rgba(16,185,129,0.14)' }}>
            <div className="ms-bento-icon" style={{ background: 'rgba(16,185,129,0.12)', color: 'var(--ms-green)' }}>
              {Icons.terminal}
            </div>
            <div className="ms-bento-title">Termis PTY & Terminal Switch</div>
            <p className="ms-bento-desc">
              Android native shell and Alpine Linux proot environment with ANSI output, background sessions, and auto-routing via <code>mscode.terminalSwitch</code>.
            </p>
            <div className="ms-terminal-mini">
              <div><span className="ms-prompt">root@mscode:~# </span><span className="ms-cmd">uname -a</span></div>
              <div><span className="ms-out">Linux localhost arm64</span></div>
              <div><span className="ms-prompt">root@mscode:~# </span><span className="ms-cmd ms-blink">_</span></div>
            </div>
          </TiltCard>
        </Reveal>

        {/* Git */}
        <Reveal delay={0.15}>
          <TiltCard className="ms-bento-card" style={{ '--glow-color': 'rgba(245,158,11,0.14)' }}>
            <div className="ms-bento-icon" style={{ background: 'rgba(245,158,11,0.12)', color: 'var(--ms-amber)' }}>
              {Icons.git}
            </div>
            <div className="ms-bento-title">Integrated Git Workbench</div>
            <p className="ms-bento-desc">
              Stage files, inspect diffs, switch or create branches, commit, stash, push, and pull directly inside Source Control or from extensions via <code>mscode.git</code>.
            </p>
            <span className="ms-bento-tag">{Icons.check} Native Git Engine</span>
          </TiltCard>
        </Reveal>

        {/* LSP — span 2 */}
        <Reveal delay={0.2}>
          <TiltCard className="ms-bento-card span2" style={{ '--glow-color': 'rgba(59,130,246,0.14)' }}>
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <div className="ms-bento-icon" style={{ background: 'rgba(59,130,246,0.12)', color: 'var(--ms-accent)' }}>
                  {Icons.lsp}
                </div>
                <div className="ms-bento-title">Language Server Protocol (LSP)</div>
                <p className="ms-bento-desc">
                  Runs both in-browser Web Worker language servers (TypeScript, HTML, CSS, JSON) and Linux stdio servers (Intelephense PHP, Pyright, Eclipse JDT.LS, clangd, Dart) with completions, hover docs, go-to-definition, and diagnostics.
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', justifyContent: 'center' }}>
                {['TypeScript / JS', 'PHP', 'Python', 'Java', 'HTML / CSS', 'Dart / C++'].map((lang) => (
                  <div key={lang} className="ms-lang-item">
                    <span className="ms-lang-dot" />
                    {lang}
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </Reveal>

        {/* Extension API & CLI */}
        <Reveal delay={0.25}>
          <TiltCard className="ms-bento-card" style={{ '--glow-color': 'rgba(139,92,246,0.14)' }}>
            <div className="ms-bento-icon" style={{ background: 'rgba(139,92,246,0.12)', color: 'var(--ms-accent2)' }}>
              {Icons.plugin}
            </div>
            <div className="ms-bento-title">Extension API & MSCE CLI</div>
            <p className="ms-bento-desc">
              21 typed runtime modules, JSON manifests, <code>esbuild</code> bundling, <code>.msxt</code> packaging, and Store publishing via <code>npx @monostudio/msce</code>.
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span className="ms-bento-tag">{Icons.check} msce package</span>
              <span className="ms-bento-tag">{Icons.check} msce publish</span>
            </div>
          </TiltCard>
        </Reveal>

        {/* Mono Browser */}
        <Reveal delay={0.3}>
          <TiltCard className="ms-bento-card" style={{ '--glow-color': 'rgba(14,165,233,0.14)' }}>
            <div className="ms-bento-icon" style={{ background: 'rgba(14,165,233,0.12)', color: 'var(--ms-sky)' }}>
              {Icons.website}
            </div>
            <div className="ms-bento-title">Mono Browser (window.browser)</div>
            <p className="ms-bento-desc">
              Preview HTML, LAMP/PHP projects, or local dev servers side-by-side or in tabs with responsive viewport presets, zoom controls, and custom server resolvers.
            </p>
            <span className="ms-bento-tag">{Icons.check} Side-by-Side Preview</span>
          </TiltCard>
        </Reveal>

        {/* Themes & File Icons */}
        <Reveal delay={0.35}>
          <TiltCard className="ms-bento-card" style={{ '--glow-color': 'rgba(236,72,153,0.14)' }}>
            <div className="ms-bento-icon" style={{ background: 'rgba(236,72,153,0.12)', color: 'var(--ms-pink)' }}>
              {Icons.star}
            </div>
            <div className="ms-bento-title">Color, File & Product Icon Themes</div>
            <p className="ms-bento-desc">
              Ship JSON Color Themes, SVG/PNG or TTF/WOFF File Icon Themes, and Product Icon Themes with zero JavaScript required.
            </p>
            <span className="ms-bento-tag">{Icons.check} Declarative Themes</span>
          </TiltCard>
        </Reveal>

        {/* JSONC Config & i18n */}
        <Reveal delay={0.4}>
          <TiltCard className="ms-bento-card span2" style={{ '--glow-color': 'rgba(56, 189, 248, 0.14)' }}>
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ flex: 1, minWidth: '220px' }}>
                <div className="ms-bento-icon" style={{ background: 'rgba(56, 189, 248, 0.12)', color: 'var(--ms-sky)' }}>
                  {Icons.globe}
                </div>
                <div className="ms-bento-title">Schema Settings & Multi-Language l10n</div>
                <p className="ms-bento-desc">
                  Register typed settings under <code>contributes.configuration</code>, translate manifests via <code>manifest.nls*.json</code>, and localize runtime text with <code>mscode.l10n.t()</code>.
                </p>
              </div>
              <div style={{ flex: 1, minWidth: '240px' }} className="ms-terminal-mini">
                <div style={{ color: 'var(--ms-sky)', marginBottom: '4px' }}>// settings + l10n.t()</div>
                <div>"editor.fontSize": <span style={{ color: 'var(--ms-amber)' }}>14</span></div>
                <div>"terminal.backend": <span style={{ color: 'var(--ms-green)' }}>"auto"</span></div>
                <div>mscode.l10n.t(<span style={{ color: 'var(--ms-green)' }}>'Build complete'</span>)</div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Extension Section ───────────────────────────────────────────────────────
function ExtensionSection() {
  return (
    <section className="ms-ext-section">
      <Reveal>
        <div className="ms-section-label">{Icons.plugin} Extension Ecosystem</div>
        <h2 className="ms-section-title">Build once.<br />Ship everywhere.</h2>
        <p className="ms-section-sub">
          Beginner-friendly step-by-step guides take you from a 2-file theme pack to full LSP language extensions.
        </p>
      </Reveal>

      <div className="ms-ext-layout">
        <div className="ms-ext-steps">
          {[
            { n: '01', title: 'Scaffold with MSCE', desc: 'Run npx @monostudio/msce init to choose a starter template with synced TypeScript typings.' },
            { n: '02', title: 'Declare manifest.json', desc: 'Configure id, activates, commands, menus, settings, themes, or file icons in clean JSON.' },
            { n: '03', title: 'Validate & bundle', desc: 'Run msce validate and msce build or msce watch for fast esbuild compilation.' },
            { n: '04', title: 'Package & publish', desc: 'Package a portable .msxt archive with msce package or publish directly via msce publish.' },
          ].map((s, i) => (
            <Reveal delay={0.08 * i} key={s.n} direction="right">
              <div className="ms-step ms-hover-lift">
                <div className="ms-step-num">{s.n}</div>
                <div>
                  <div className="ms-step-title">{s.title}</div>
                  <p className="ms-step-desc">{s.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.35}>
            <div style={{ marginTop: 12 }}>
              <Link to="/docs/build/hello-world" className="ms-btn-primary">
                Start Building {Icons.arrowRight}
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} direction="left">
          <div className="ms-manifest-card">
            <div className="ms-manifest-header">
              <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#f59e0b' }} />
              <span>manifest.json</span>
            </div>
            <div className="ms-manifest-body">
              <div><span className="j-br">{'{'}</span></div>
              <div>&nbsp;&nbsp;<span className="j-key">"id"</span><span className="j-br">: </span><span className="j-str">"acme.hello-extension"</span><span className="j-br">,</span></div>
              <div>&nbsp;&nbsp;<span className="j-key">"name"</span><span className="j-br">: </span><span className="j-str">"Hello Extension"</span><span className="j-br">,</span></div>
              <div>&nbsp;&nbsp;<span className="j-key">"version"</span><span className="j-br">: </span><span className="j-str">"1.0.0"</span><span className="j-br">,</span></div>
              <div>&nbsp;&nbsp;<span className="j-key">"main"</span><span className="j-br">: </span><span className="j-str">"./out/extension.js"</span><span className="j-br">,</span></div>
              <div>&nbsp;&nbsp;<span className="j-key">"activates"</span><span className="j-br">: [</span><span className="j-str">"onCommand:hello.greet"</span><span className="j-br">],</span></div>
              <div>&nbsp;&nbsp;<span className="j-key">"contributes"</span><span className="j-br">: {'{'}</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="j-key">"commands"</span><span className="j-br">: [</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="j-br">{'{'} </span><span className="j-key">"id"</span><span className="j-br">: </span><span className="j-str">"hello.greet"</span><span className="j-br">, </span><span className="j-key">"title"</span><span className="j-br">: </span><span className="j-str">"Greet"</span><span className="j-br"> {'}'}</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="j-br">]</span></div>
              <div>&nbsp;&nbsp;<span className="j-br">{'}'}</span></div>
              <div><span className="j-br">{'}'}</span></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Platform Section ────────────────────────────────────────────────────────
function PlatformSection() {
  return (
    <section className="ms-platform-section">
      <Reveal>
        <div className="ms-section-label">{Icons.mobile} Cross-Platform</div>
        <h2 className="ms-section-title">Desktop power.<br />Zero compromise.</h2>
        <p className="ms-section-sub">
          Mono Studio is engineered for Android and Web preview — built around a mobile-first workspace and open extension ecosystem.
        </p>
      </Reveal>

      <div className="ms-platform-cards">
        <Reveal delay={0.1} direction="right">
          <TiltCard className="ms-platform-card android">
            <div className="ms-platform-icon" style={{ background: 'rgba(16,185,129,0.12)', color: 'var(--ms-green)' }}>
              {Icons.android}
            </div>
            <div className="ms-platform-title">Android</div>
            <p className="ms-platform-desc">
              Full mobile IDE powered by Mono Editor, native device filesystem access, Alpine Linux runtime via proot, and extensions.
            </p>
            <ul className="ms-platform-feats">
              {[
                'Hardware keyboard shortcuts & custom keybindings',
                'Termis PTY sessions, Output channels & Problems panel',
                'Command Palette & touch gesture navigation',
                'LSP servers, formatters & task runners',
              ].map((f) => (
                <li key={f} className="ms-platform-feat">
                  <span className="ms-feat-check" style={{ background: 'rgba(16,185,129,0.14)', color: 'var(--ms-green)' }}>
                    {Icons.check}
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </TiltCard>
        </Reveal>

        <Reveal delay={0.2} direction="left">
          <TiltCard className="ms-platform-card web">
            <div className="ms-platform-icon" style={{ background: 'rgba(59,130,246,0.12)', color: 'var(--ms-accent)' }}>
              {Icons.web}
            </div>
            <div className="ms-platform-title">Web Workspace & Sandbox</div>
            <p className="ms-platform-desc">
              Run Mono Studio right in the browser for UI testing, theme development, Web Worker language servers, and extension prototyping.
            </p>
            <ul className="ms-platform-feats">
              {[
                'IndexedDB virtual filesystem + web preview',
                'Web Worker LSP for TypeScript, HTML, CSS & JSON',
                'Instant workspace & theme inspection',
                'Open-source at github.com/monostudio-in/mscode',
              ].map((f) => (
                <li key={f} className="ms-platform-feat">
                  <span className="ms-feat-check" style={{ background: 'rgba(59,130,246,0.14)', color: 'var(--ms-accent)' }}>
                    {Icons.check}
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Final CTA ───────────────────────────────────────────────────────────────
function FinalCTA() {
  return (
    <Reveal direction="up">
      <div className="ms-final-cta">
        <div className="ms-final-cta-label">
          {Icons.star} Get Started
        </div>
        <h2 className="ms-final-cta-title">Ready to code or build<br />your next extension?</h2>
        <p className="ms-final-cta-sub">
          Explore official extension guides, follow beginner-friendly extension tutorials, or inspect every module in the API reference.
        </p>
        <div className="ms-final-cta-btns">
          <Link to="/docs/mono-studio/extensions/" className="ms-btn-primary">
            Official Extensions {Icons.arrowRight}
          </Link>
          <Link to="/docs/build/" className="ms-btn-outline">
            Build Extensions
          </Link>
          <a href="https://t.me/monostudio_in" className="ms-btn-outline" target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
          <a href="https://github.com/monostudio-in/mscode" className="ms-btn-outline" target="_blank" rel="noopener noreferrer">
            {Icons.github} GitHub
          </a>
        </div>
      </div>
    </Reveal>
  );
}

// ─── Main Export ─────────────────────────────────────────────────────────────
export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Documentation, official extension guides, and Extension API SDK for Mono Studio IDE."
    >
      <div className="ms-page">
        <HomepageHeader />
        <IDEMockup />
        <div className="ms-divider" />
        <NewFeaturesSection />
        <div className="ms-divider" />
        <BentoFeatures />
        <div className="ms-divider" />
        <ExtensionSection />
        <div className="ms-divider" />
        <PlatformSection />
        <FinalCTA />
      </div>
    </Layout>
  );
}