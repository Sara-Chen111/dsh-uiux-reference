/**
 * dsh-uiux-reference — client half.
 *
 * One row in the sidebar's "More" menu opens the original UX｜UI 素材参考集
 * in the main panel. The atlas is the original single-file page, embedded
 * verbatim (srcdoc); the only addition is a dark stylesheet that goes live
 * while the host is in a dark colour scheme.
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
    const ENTRY_LABEL = 'UX｜UI 素材参考集';

    const SITE_HTML = '__UXR_SITE_HTML__';
    const DARK_CSS = '__UXR_DARK_CSS__';
    const PLUGIN_CSS = '__UXR_PLUGIN_CSS__';

    const HTML_OPEN_LIGHT = '<html lang="zh-Hans">';
    const HTML_OPEN_DARK = '<html lang="zh-Hans" data-dsh-dark>';
    const HEAD_CLOSE = '</head>';

    /** The atlas as the iframe sees it: original page + (inert) dark sheet. */
    function buildSiteDoc(dark) {
      let doc = SITE_HTML;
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

    /**
     * One row in the sidebar's "More" menu. This is deliberately a plain
     * menu item (role=menuitem) rather than a sidebar.panellist entry, so the
     * atlas never shows up in the pinned sidebar list: it lives in "More".
     */
    function MoreMenuRow(props) {
      const onDismiss = props && props.onDismiss;
      const openAtlas = props && props.openAtlas;
      return h('div', { className: 'uxr-more' },
        h('button', {
          type: 'button',
          role: 'menuitem',
          className: 'uxr-more-item',
          title: ENTRY_LABEL,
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
          h('span', { className: 'uxr-more-label' }, ENTRY_LABEL)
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
      const useTheme = props && props.useTheme;
      const colorScheme = typeof useTheme === 'function'
        ? useTheme(function (snapshot) {
          return snapshot && snapshot.active ? snapshot.active.colorScheme : undefined;
        })
        : undefined;
      const isDark = colorScheme === 'dark';

      const initialDarkRef = useRef(isDark);
      const srcDocRef = useRef(null);
      if (srcDocRef.current === null) srcDocRef.current = buildSiteDoc(initialDarkRef.current);

      const frameRef = useRef(null);
      const darkRef = useRef(isDark);
      darkRef.current = isDark;

      useEffect(function () {
        applyFrameTheme(frameRef.current, isDark);
      }, [isDark]);

      return h('div', { className: 'uxr-atlas' },
        h('iframe', {
          ref: frameRef,
          className: 'uxr-atlas-frame',
          title: ENTRY_LABEL,
          srcDoc: srcDocRef.current,
          onLoad: function () {
            applyFrameTheme(frameRef.current, darkRef.current);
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
              }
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

    return { inject: ['slots'], apply: apply };
  }
});
