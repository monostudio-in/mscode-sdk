import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';

const ALLOWED_INLINE_STYLE_PROPS = new Set([
  'width',
  'max-width',
  'min-width',
  'height',
  'max-height',
  'min-height',
  'display',
  'flex-direction',
  'flex-wrap',
  'justify-content',
  'align-items',
  'align-content',
  'gap',
  'row-gap',
  'column-gap',
  'text-align',
  'vertical-align',
  'margin',
  'margin-top',
  'margin-right',
  'margin-bottom',
  'margin-left',
  'padding',
  'padding-top',
  'padding-right',
  'padding-bottom',
  'padding-left',
  'border',
  'border-radius',
  'object-fit',
  'font-size',
  'font-weight',
  'font-style',
  'line-height',
  'color',
  'background',
  'background-color',
  'opacity',
]);

const UNSAFE_CSS_VALUE_RE = /(?:url\s*\(|expression\s*\(|javascript:|vbscript:|data:|@import|behavior\s*:|-moz-binding)/i;

function sanitizeCssString(rawStyle: string): string | undefined {
  const safeParts: string[] = [];
  for (const decl of rawStyle.split(';')) {
    const colonIdx = decl.indexOf(':');
    if (colonIdx <= 0) continue;
    const prop = decl.slice(0, colonIdx).trim().toLowerCase();
    const val = decl.slice(colonIdx + 1).trim();
    if (!prop || !val) continue;
    if (!ALLOWED_INLINE_STYLE_PROPS.has(prop)) continue;
    if (UNSAFE_CSS_VALUE_RE.test(val)) continue;
    if (val.length > 160) continue;
    safeParts.push(`${prop}: ${val}`);
  }
  return safeParts.length > 0 ? safeParts.join('; ') : undefined;
}

function isSafeHttpOrRelativeUrl(rawUrl: unknown): boolean {
  const val = String(rawUrl || '').trim();
  if (!val) return false;
  if (val.startsWith('#') || val.startsWith('/')) return true;
  if (/^[a-zA-Z0-9._/-]+$/.test(val)) return true;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

function isSafeImageSrc(rawSrc: unknown): boolean {
  const val = String(rawSrc || '').trim();
  if (!val) return false;
  if (val.startsWith('/') && !val.startsWith('//')) return true;
  if (/^[a-zA-Z0-9._/-]+$/.test(val) && !val.includes(':')) return true;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const ALIGN_ATTR: [string, ...string[]] = ['align', 'left', 'center', 'right', 'justify'];

const MARKDOWN_SANITIZE_SCHEMA = {
  ...defaultSchema,
  tagNames: Array.from(
    new Set([
      ...(defaultSchema.tagNames || []),
      'br',
      'hr',
      'details',
      'summary',
      'figure',
      'figcaption',
      'kbd',
      'sub',
      'sup',
      'mark',
      'picture',
      'source',
    ]),
  ).filter((tag) => !['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'textarea', 'select'].includes(tag)),
  protocols: {
    ...(defaultSchema.protocols || {}),
    href: ['http', 'https', 'mailto'],
    src: ['http', 'https'],
  },
  attributes: {
    ...(defaultSchema.attributes || {}),
    '*': [...((defaultSchema.attributes && defaultSchema.attributes['*']) || []), 'style', ALIGN_ATTR],
    p: [...((defaultSchema.attributes && defaultSchema.attributes.p) || []), ALIGN_ATTR, 'style'],
    div: [...((defaultSchema.attributes && defaultSchema.attributes.div) || []), ALIGN_ATTR, 'style'],
    h1: [...((defaultSchema.attributes && defaultSchema.attributes.h1) || []), ALIGN_ATTR, 'style'],
    h2: [...((defaultSchema.attributes && defaultSchema.attributes.h2) || []), ALIGN_ATTR, 'style'],
    h3: [...((defaultSchema.attributes && defaultSchema.attributes.h3) || []), ALIGN_ATTR, 'style'],
    h4: [...((defaultSchema.attributes && defaultSchema.attributes.h4) || []), ALIGN_ATTR, 'style'],
    h5: [...((defaultSchema.attributes && defaultSchema.attributes.h5) || []), ALIGN_ATTR, 'style'],
    h6: [...((defaultSchema.attributes && defaultSchema.attributes.h6) || []), ALIGN_ATTR, 'style'],
    td: [...((defaultSchema.attributes && defaultSchema.attributes.td) || []), ALIGN_ATTR, 'style', 'colspan', 'rowspan'],
    th: [...((defaultSchema.attributes && defaultSchema.attributes.th) || []), ALIGN_ATTR, 'style', 'colspan', 'rowspan'],
    img: [
      ...((defaultSchema.attributes && defaultSchema.attributes.img) || []),
      'src',
      'alt',
      'title',
      'width',
      'height',
      'loading',
      ALIGN_ATTR,
      'style',
    ],
    a: [...((defaultSchema.attributes && defaultSchema.attributes.a) || []), 'href', 'title', 'target', 'rel', 'style'],
    source: ['srcset', 'media', 'type'],
  },
};

function walkAndSanitizeHast(node: any): void {
  if (!node || typeof node !== 'object') return;
  if (node.type === 'element' && node.properties && typeof node.properties === 'object') {
    if (typeof node.properties.style === 'string') {
      const cleaned = sanitizeCssString(node.properties.style);
      if (cleaned) node.properties.style = cleaned;
      else delete node.properties.style;
    } else if (node.properties.style !== undefined) {
      delete node.properties.style;
    }

    if (node.tagName === 'a') {
      if (!isSafeHttpOrRelativeUrl(node.properties.href)) {
        delete node.properties.href;
      } else {
        const hrefStr = String(node.properties.href || '');
        if (/^https?:\/\//i.test(hrefStr)) {
          node.properties.target = '_blank';
          node.properties.rel = 'noopener noreferrer';
        }
      }
    }

    if (node.tagName === 'img') {
      if (!isSafeImageSrc(node.properties.src)) {
        delete node.properties.src;
      } else {
        node.properties.referrerPolicy = 'no-referrer';
        if (!node.properties.loading) {
          node.properties.loading = 'lazy';
        }
      }
    }
  }

  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      walkAndSanitizeHast(child);
    }
  }
}

function rehypeSafeInlinePresentation() {
  return (tree: any) => {
    walkAndSanitizeHast(tree);
  };
}

export const SafeMarkdown: React.FC<{ children: string }> = ({ children }) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw, [rehypeSanitize, MARKDOWN_SANITIZE_SCHEMA], rehypeSafeInlinePresentation]}
      components={{
        a: ({ node: _node, href, children: linkChildren, ...props }) => {
          const safeHref = isSafeHttpOrRelativeUrl(href) ? href : undefined;
          const isExternal = Boolean(safeHref && /^https?:\/\//i.test(safeHref));
          return (
            <a
              {...props}
              href={safeHref}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
            >
              {linkChildren}
            </a>
          );
        },
        img: ({ node: _node, src, alt, style, ...props }) => {
          if (!isSafeImageSrc(src)) return null;
          return (
            <img
              {...props}
              src={src}
              alt={alt || ''}
              referrerPolicy="no-referrer"
              loading="lazy"
              style={{
                maxWidth: '100%',
                height: 'auto',
                ...style,
              }}
            />
          );
        },
      }}
    >
      {children}
    </ReactMarkdown>
  );
};
