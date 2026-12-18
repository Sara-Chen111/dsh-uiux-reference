/**
 * dsh-uiux-reference — client half.
 *
 * One row in the sidebar's "More" menu opens the original UX｜UI 素材参考集
 * in the main panel. The row also offers "pin to left sidebar": the atlas
 * then joins the sidebar's own panel list (and can be unpinned there with
 * the sidebar's native pin button). The atlas is the original single-file
 * page, embedded verbatim (srcdoc); the host view omits the browser tab icon
 * and uses a dark stylesheet while the host is in a dark colour scheme.
 *
 * build.mjs replaces the three string placeholders below with real string
 * literals: the atlas HTML, the dark stylesheet, and the plugin stylesheet.
 */
window.__ModuleLoader__.load({
  id: 'dsh-uiux-reference',
  factory: function (require) {
    'use strict';

    const React = require('react');
    const h = React.createElement;
    const { useEffect, useRef } = React;

    const PANEL_ID = 'dsh-uiux-reference';
    const PIN_STORAGE_KEY = 'dsh-uiux-reference:pinned';
    // srcdoc and its host share the same origin and storage. The iframe
    // remains the authority after a manual choice, even with storage blocked.
    const languageListeners = new Set();
    function initialLanguage() {
      try {
        const saved = window.localStorage.getItem('ux-atlas-1-lang');
        if (saved === 'en' || saved === 'zh') return saved;
      } catch (error) {
        // A storage policy need not prevent the atlas opening.
      }
      const locale = window.navigator && window.navigator.language;
      return /^zh(?:-|$)/i.test(locale || 'zh') ? 'zh' : 'en';
    }
    let language = initialLanguage();
    function entryLabel() {
      return language === 'zh' ? 'UX｜UI 素材参考集' : 'UX/UI Reference Atlas';
    }
    function syncLanguage(event) {
      const lang = event.currentTarget.document.documentElement.lang;
      const next = lang === 'en' ? 'en' : 'zh';
      if (next === language) return;
      language = next;
      for (const listener of languageListeners) listener(next);
    }

    const SITE_HTML = '__UXR_SITE_HTML__';
    const DARK_CSS = '__UXR_DARK_CSS__';
    const PLUGIN_CSS = '__UXR_PLUGIN_CSS__';

    const HTML_OPEN_LIGHT = '<html lang="zh-Hans">';
    const HTML_OPEN_DARK = '<html lang="zh-Hans" data-dsh-dark>';
    const HEAD_CLOSE = '</head>';

    /** Whether the user chose to keep the atlas pinned in the sidebar. */
    function readPinned() {
      try {
        return typeof window !== 'undefined' && window.localStorage
          ? window.localStorage.getItem(PIN_STORAGE_KEY) === '1'
          : false;
      } catch (error) {
        return false;
      }
    }

    let sessionPinned = readPinned();

    /** Remember the pin choice so it survives a reload (the host's own pin
     *  state is in memory only). */
    function writePinned(pinned) {
      sessionPinned = pinned;
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(PIN_STORAGE_KEY, pinned ? '1' : '0');
        }
      } catch (error) {
        /* storage may be unavailable; the choice still applies this session */
      }
    }

    /** Keep the standalone favicon out of srcdoc under the DSH image policy. */
    function buildSiteDoc(dark) {
      let doc = SITE_HTML.replace(/<link rel="icon" href="data:image\/svg\+xml,[^"]*">\n?/, '');
      const darkStyle = '<style id="dsh-uiux-dark-theme">\n' + DARK_CSS + '\n</style>\n';
      doc = doc.replace(HEAD_CLOSE, darkStyle + HEAD_CLOSE);
      if (dark) doc = doc.replace(HTML_OPEN_LIGHT, HTML_OPEN_DARK);
      return doc;
    }

    /** Toggle the dark look in place, so the atlas keeps its state/scroll. */
    function applyFrameTheme(frame, dark) {
      if (!frame) return;
      let doc;
      try {
        doc = frame.contentDocument;
      } catch (error) {
        return;
      }
      if (!doc || !doc.documentElement) return;
      const root = doc.documentElement;
      if (dark) root.setAttribute('data-dsh-dark', '');
      else root.removeAttribute('data-dsh-dark');
      root.style.colorScheme = dark ? 'dark' : 'light';
    }

    /** The atlas mark: the site's own three-petal flower. */
    function FlowerGlyph(props) {
      const size = props && props.size ? props.size : 14;
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 40 40',
        'aria-hidden': 'true',
        focusable: 'false'
      },
        h('g', { fill: 'currentColor', transform: 'rotate(-20 20 20)' },
          h('ellipse', { cx: 20, cy: 20, rx: 19, ry: 7 }),
          h('ellipse', { cx: 20, cy: 20, rx: 19, ry: 7, transform: 'rotate(60 20 20)' }),
          h('ellipse', { cx: 20, cy: 20, rx: 19, ry: 7, transform: 'rotate(120 20 20)' })
        ),
        h('circle', { cx: 20, cy: 20, r: 4.1, fill: '#fff' })
      );
    }

    /** The host's own pin-outline mark, redrawn at the menu row's size. */
    function PinGlyph(props) {
      const size = props && props.size ? props.size : 14;
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 16 16',
        fill: 'none',
        strokeWidth: 1.25,
        'aria-hidden': 'true',
        focusable: 'false'
      },
        h('path', {
          d: 'M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z',
          stroke: 'currentColor',
          strokeLinejoin: 'round',
          vectorEffect: 'non-scaling-stroke'
        }),
        h('path', {
          d: 'M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z',
          fill: 'currentColor'
        })
      );
    }

    /** The icon the sidebar renders for a `sidebar.panellist` entry. */
    function SidebarEntryIcon(props) {
      const size = props && props.size ? props.size : 16;
      return h('span', { className: 'uxr-panel-icon', 'aria-hidden': 'true' },
        h(FlowerGlyph, { size: size })
      );
    }

    /**
     * One row in the sidebar's "More" menu, plus its pin button. While the
     * panel is not registered in `sidebar.panellist` this row is the only
     * entry point; once registered, the sidebar's own panel list (pinned) or
     * the host's entry-customization row (unpinned) takes over, so this row
     * steps aside.
     */
    function MoreMenuRow(props) {
      const [locale, setLocale] = React.useState(language);
      useEffect(function () {
        languageListeners.add(setLocale);
        return function () { languageListeners.delete(setLocale); };
      }, []);
      const english = locale === 'en';
      const onDismiss = props && props.onDismiss;
      const openAtlas = props && props.openAtlas;
      const pinToSidebar = props && props.pinToSidebar;
      const onPinnedChange = props && props.onPinnedChange;
      const entries = props && Array.isArray(props.entries) ? props.entries : [];
      let mine = null;
      for (let i = 0; i < entries.length; i += 1) {
        if (entries[i] && entries[i].id === PANEL_ID) {
          mine = entries[i];
          break;
        }
      }
      const minePinned = mine ? mine.pinned !== false : null;

      // The host's pin state only lives in memory; remember the sidebar's
      // native pin / unpin choices for the next launch.
      useEffect(function () {
        if (minePinned !== null) writePinned(minePinned);
      }, [minePinned]);

      if (mine) return null;

      function onPinClick(event) {
        if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        try {
          if (typeof onPinnedChange === 'function') onPinnedChange(PANEL_ID, true);
        } catch (error) {
          console.error('[dsh-uiux-reference] could not update the sidebar pin state', error);
        }
        try {
          if (typeof pinToSidebar === 'function') pinToSidebar();
        } catch (error) {
          console.error('[dsh-uiux-reference] could not pin the atlas to the sidebar', error);
        }
        try {
          if (typeof onDismiss === 'function') onDismiss();
        } catch (error) {
          /* the menu may already be closing */
        }
      }

      return h('div', { className: 'uxr-more' },
        h('div', { className: 'uxr-more-row' },
          h('button', {
            type: 'button',
            role: 'menuitem',
            className: 'uxr-more-item',
            title: entryLabel(),
            onClick: function () {
              try {
                if (typeof onDismiss === 'function') onDismiss();
              } catch (error) {
                /* the menu may already be closing */
              }
              try {
                if (typeof openAtlas === 'function') openAtlas();
              } catch (error) {
                console.error('[dsh-uiux-reference] could not open the atlas panel', error);
              }
            }
          },
            h('span', { className: 'uxr-more-icon' }, h(FlowerGlyph, { size: 14 })),
            h('span', { className: 'uxr-more-label' }, entryLabel())
          ),
          h('button', {
            type: 'button',
            role: 'menuitem',
            className: 'uxr-more-pin',
            title: english ? 'Pin to sidebar' : '固定到左侧栏',
            'aria-label': english ? 'Pin ' + entryLabel() + ' to sidebar' : '将 ' + entryLabel() + ' 固定到左侧栏',
            onClick: onPinClick
          }, h(PinGlyph, { size: 14 }))
        ),
        h('div', { className: 'uxr-more-sep', role: 'presentation' })
      );
    }

    /**
     * The main-panel page. It fills the panel with one iframe. The iframe
     * document is built once (so a theme switch never reloads it and never
     * loses the user's scroll, filter or dialog); colour-scheme changes are
     * forwarded as the html[data-dsh-dark] attribute.
     */
    function AtlasPage(props) {
      const [locale, setLocale] = React.useState(language);
      const colorScheme = props.useTheme(function (snapshot) {
        return snapshot && snapshot.active ? snapshot.active.colorScheme : undefined;
      });
      const isDark = colorScheme === 'dark';

      const initialDarkRef = useRef(isDark);
      const srcDocRef = useRef(null);
      if (srcDocRef.current === null) srcDocRef.current = buildSiteDoc(initialDarkRef.current);

      const frameRef = useRef(null);
      const darkRef = useRef(isDark);
      darkRef.current = isDark;

      useEffect(function () {
        const frame = frameRef.current;
        languageListeners.add(setLocale);
        return function () {
          languageListeners.delete(setLocale);
          if (frame && frame.contentWindow) frame.contentWindow.removeEventListener('ux-atlas:language', syncLanguage);
        };
      }, []);
      useEffect(function () {
        applyFrameTheme(frameRef.current, isDark);
      }, [isDark]);

      return h('div', { className: 'uxr-atlas' },
        h('iframe', {
          ref: frameRef,
          className: 'uxr-atlas-frame',
          title: locale === 'zh' ? 'UX｜UI 素材参考集' : 'UX/UI Reference Atlas',
          srcDoc: srcDocRef.current,
          onLoad: function () {
            const frame = frameRef.current;
            applyFrameTheme(frame, darkRef.current);
            if (frame && frame.contentWindow) {
              frame.contentWindow.addEventListener('ux-atlas:language', syncLanguage);
              syncLanguage({ currentTarget: frame.contentWindow });
            }
          }
        })
      );
    }

    function apply(ctx) {
      ctx.effect(function () {
        if (typeof document === 'undefined') return function () {};
        const stale = document.querySelector('style[data-plugin="dsh-uiux-reference"]');
        if (stale) stale.remove();
        const style = document.createElement('style');
        style.setAttribute('data-plugin', 'dsh-uiux-reference');
        style.textContent = PLUGIN_CSS;
        (document.head || document.documentElement).appendChild(style);
        return function () {
          style.remove();
        };
      });

      let sidebarSlotReady = false;
      let sidebarEntryDispose = null;

      /** Register the atlas as a native sidebar panel (only while pinned). */
      function ensureSidebarEntry() {
        if (!sidebarSlotReady || sidebarEntryDispose !== null) return;
        try {
          sidebarEntryDispose = ctx.slots.register({
            name: 'sidebar.panellist',
            id: PANEL_ID,
            order: 25,
            label: entryLabel()
          }, SidebarEntryIcon);
        } catch (error) {
          sidebarEntryDispose = null;
          console.error('[dsh-uiux-reference] could not add the sidebar entry', error);
        }
      }

      // Refresh just the label registration. Do not remount the main panel
      // or change the user's pinned preference while switching languages.
      ctx.effect(function () {
        function updateEntry() {
          if (sidebarEntryDispose === null) return;
          const dispose = sidebarEntryDispose;
          sidebarEntryDispose = null;
          dispose();
          if (sessionPinned) ensureSidebarEntry();
        }
        languageListeners.add(updateEntry);
        return function () { languageListeners.delete(updateEntry); };
      });

      ctx.slots.inject('sidebar.panellist', function () {
        sidebarSlotReady = true;
        if (sessionPinned) ensureSidebarEntry();
        return function () {
          sidebarSlotReady = false;
          if (sidebarEntryDispose !== null) {
            const dispose = sidebarEntryDispose;
            sidebarEntryDispose = null;
            try {
              dispose();
            } catch (error) {
              /* the host may already have dropped the registration */
            }
          }
        };
      });

      function pinToSidebar() {
        writePinned(true);
        ensureSidebarEntry();
      }

      ctx.slots.inject('sidebar.panellist.actions', function () {
        return ctx.slots.register({
          name: 'sidebar.panellist.actions',
          id: 'dsh-uiux-reference-more',
          order: -10,
          inject: function () {
            return {
              openAtlas: function () {
                const layout = ctx.get('layout');
                if (!layout || typeof layout.selectPanel !== 'function') {
                  throw new Error('the layout service is unavailable');
                }
                layout.selectPanel(PANEL_ID);
              },
              pinToSidebar: pinToSidebar
            };
          }
        }, MoreMenuRow);
      });

      ctx.slots.inject('main', function () {
        return ctx.slots.register({
          name: 'main',
          key: PANEL_ID
        }, AtlasPage);
      });
    }

    return { inject: ['slots', 'theme'], apply: apply };
  }
});
