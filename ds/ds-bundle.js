/* @ds-bundle: {"format":4,"namespace":"DesignSystem_c47d05","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"StatCard","sourcePath":"components/data/StatCard.jsx"},{"name":"StockLevelBar","sourcePath":"components/data/StockLevelBar.jsx"},{"name":"Table","sourcePath":"components/data/Table.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"57116dfed7c2","components/core/Button.jsx":"0f126ffad82e","components/core/Icon.jsx":"348eed788fe6","components/core/IconButton.jsx":"8ea6f180846c","components/core/Tag.jsx":"5717e3e69665","components/data/StatCard.jsx":"61544b1f3bb4","components/data/StockLevelBar.jsx":"998f19f05700","components/data/Table.jsx":"ea4a59275356","components/feedback/Alert.jsx":"5b59d35e8c06","components/feedback/Dialog.jsx":"6618a3b887bb","components/feedback/Toast.jsx":"4c52acffc638","components/feedback/Tooltip.jsx":"16e092e758b1","components/forms/Checkbox.jsx":"60efa0979325","components/forms/Input.jsx":"8c7cc2a23277","components/forms/Radio.jsx":"44dbd1f3dce0","components/forms/Select.jsx":"2683fdb93384","components/forms/Switch.jsx":"c354333dd95f","components/navigation/Tabs.jsx":"2cf1aff66d0f","ui_kits/stock-dashboard/DashboardScreen.jsx":"23ffb9006d6e","ui_kits/stock-dashboard/Sidebar.jsx":"08ed9541205a","ui_kits/stock-dashboard/TopBar.jsx":"4bfca2b924f7"},"inlinedExternals":[],"unexposedExports":[]} */

if (typeof window.__iconUrl !== 'function') {
const __ICONS = {"message-circle":"<path d=\"M12 4C6.9 4 3 7.4 3 11.6c0 2.3 1.2 4.4 3.1 5.8L5.5 21l4.1-1.9c.8.2 1.6.3 2.4.3 5.1 0 9-3.4 9-7.6S17.1 4 12 4z\"/>","file-text":"<path d=\"M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z\"/><path d=\"M14 3v4h4\"/><line x1=\"9\" y1=\"12\" x2=\"15\" y2=\"12\"/><line x1=\"9\" y1=\"15.5\" x2=\"15\" y2=\"15.5\"/><line x1=\"9\" y1=\"19\" x2=\"12\" y2=\"19\"/>","scan":"<path d=\"M4 7V5a1 1 0 0 1 1-1h2\"/><path d=\"M4 17v2a1 1 0 0 0 1 1h2\"/><path d=\"M20 7V5a1 1 0 0 0-1-1h-2\"/><path d=\"M20 17v2a1 1 0 0 1-1 1h-2\"/><line x1=\"7\" y1=\"12\" x2=\"17\" y2=\"12\"/>","search":"<circle cx=\"11\" cy=\"11\" r=\"7\"/><line x1=\"21\" y1=\"21\" x2=\"16.5\" y2=\"16.5\"/>","bell":"<path d=\"M12 3a5 5 0 0 0-5 5v3l-2.2 4.4A1 1 0 0 0 5.7 17h12.6a1 1 0 0 0 .9-1.6L17 11V8a5 5 0 0 0-5-5z\"/><path d=\"M9.5 19a2.5 2.5 0 0 0 5 0\"/>","package":"<path d=\"M4 8l8-4 8 4v8l-8 4-8-4z\"/><path d=\"M4 8l8 4 8-4\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"20\"/>","package-plus":"<path d=\"M3 9l7-3.5 7 3.5v7l-7 3.5-7-3.5z\"/><line x1=\"3\" y1=\"9\" x2=\"10\" y2=\"12.5\"/><line x1=\"10\" y1=\"12.5\" x2=\"10\" y2=\"19.5\"/><line x1=\"18\" y1=\"3\" x2=\"18\" y2=\"8\"/><line x1=\"15.5\" y1=\"5.5\" x2=\"20.5\" y2=\"5.5\"/>","package-minus":"<path d=\"M3 9l7-3.5 7 3.5v7l-7 3.5-7-3.5z\"/><line x1=\"3\" y1=\"9\" x2=\"10\" y2=\"12.5\"/><line x1=\"10\" y1=\"12.5\" x2=\"10\" y2=\"19.5\"/><line x1=\"15.5\" y1=\"5.5\" x2=\"20.5\" y2=\"5.5\"/>","package-x":"<path d=\"M3 9l7-3.5 7 3.5v7l-7 3.5-7-3.5z\"/><line x1=\"3\" y1=\"9\" x2=\"10\" y2=\"12.5\"/><line x1=\"10\" y1=\"12.5\" x2=\"10\" y2=\"19.5\"/><line x1=\"16\" y1=\"3.5\" x2=\"20\" y2=\"7.5\"/><line x1=\"20\" y1=\"3.5\" x2=\"16\" y2=\"7.5\"/>","triangle-alert":"<path d=\"M12 3.5l9.5 16.5h-19z\"/><line x1=\"12\" y1=\"9.5\" x2=\"12\" y2=\"14.5\"/><circle cx=\"12\" cy=\"17.2\" r=\"0.9\" fill=\"black\" stroke=\"none\"/>","calendar-clock":"<rect x=\"3\" y=\"5\" width=\"14\" height=\"16\" rx=\"2\"/><line x1=\"3\" y1=\"10\" x2=\"17\" y2=\"10\"/><line x1=\"7\" y1=\"3\" x2=\"7\" y2=\"7\"/><line x1=\"13\" y1=\"3\" x2=\"13\" y2=\"7\"/><circle cx=\"17\" cy=\"17\" r=\"4.2\"/><line x1=\"17\" y1=\"15\" x2=\"17\" y2=\"17\"/><line x1=\"17\" y1=\"17\" x2=\"18.6\" y2=\"18\"/>","clipboard-list":"<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><rect x=\"9\" y=\"2.5\" width=\"6\" height=\"3.5\" rx=\"1\"/><line x1=\"8\" y1=\"11\" x2=\"16\" y2=\"11\"/><line x1=\"8\" y1=\"14.5\" x2=\"16\" y2=\"14.5\"/><line x1=\"8\" y1=\"18\" x2=\"13\" y2=\"18\"/>","pill":"<rect x=\"2.5\" y=\"9.5\" width=\"19\" height=\"7\" rx=\"3.5\" transform=\"rotate(-40 12 12)\"/><line x1=\"12\" y1=\"7\" x2=\"12\" y2=\"17\" transform=\"rotate(-40 12 12)\"/>","pencil":"<path d=\"M4 20l1-4.2L15.5 5.3l3.2 3.2L8.2 19z\"/><line x1=\"13.5\" y1=\"7.3\" x2=\"16.7\" y2=\"10.5\"/>","chevron-down":"<polyline points=\"6 9 12 15 18 9\"/>","check":"<polyline points=\"5 12 10 17 19 6\"/>","user":"<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4.5 21c0-4.1 3.4-7 7.5-7s7.5 2.9 7.5 7\"/>","circle-check":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><polyline points=\"8 12.5 11 15.5 16 9.5\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><line x1=\"12\" y1=\"10.5\" x2=\"12\" y2=\"16.5\"/><circle cx=\"12\" cy=\"7.2\" r=\"1\" fill=\"black\" stroke=\"none\"/>","log-out":"<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><polyline points=\"16 17 21 12 16 7\"/><line x1=\"21\" y1=\"12\" x2=\"9\" y2=\"12\"/>","layout-dashboard":"<rect x=\"3\" y=\"3\" width=\"8\" height=\"9\" rx=\"1.5\"/><rect x=\"13\" y=\"3\" width=\"8\" height=\"5\" rx=\"1.5\"/><rect x=\"13\" y=\"10\" width=\"8\" height=\"11\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"8\" height=\"7\" rx=\"1.5\"/>","settings":"<circle cx=\"12\" cy=\"12\" r=\"3.2\"/><path d=\"M12 3v3M12 18v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M3 12h3M18 12h3M4.9 19.1l2.1-2.1M17 7l2.1-2.1\"/>","trending-down":"<polyline points=\"3 7 10 14 14 10 21 17\"/><polyline points=\"15 17 21 17 21 11\"/>"};
function __iconUrl(name){var s=__ICONS[name];if(!s)return 'https://unpkg.com/lucide-static@0.462.0/icons/'+name+'.svg';return 'data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+s+'</svg>');}

window.__iconUrl = __iconUrl;
} else {
  var __iconUrl = window.__iconUrl;
}
(() => {

const __ds_ns = (window.DesignSystem_c47d05 = window.DesignSystem_c47d05 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
const tones = {
  neutral: {
    bg: 'var(--color-neutral-200)',
    fg: 'var(--text-secondary)'
  },
  success: {
    bg: 'var(--status-success-subtle)',
    fg: 'var(--status-success-strong)'
  },
  warning: {
    bg: 'var(--status-warning-subtle)',
    fg: 'var(--status-warning-strong)'
  },
  danger: {
    bg: 'var(--status-danger-subtle)',
    fg: 'var(--status-danger-strong)'
  },
  info: {
    bg: 'var(--status-info-subtle)',
    fg: 'var(--status-info-strong)'
  },
  brand: {
    bg: 'var(--brand-primary-subtle)',
    fg: 'var(--brand-primary)'
  }
};
function Badge({
  tone = 'neutral',
  children,
  style
}) {
  const t = tones[tone] || tones.neutral;
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '3px 10px',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-body)',
      fontWeight: 600,
      fontSize: 'var(--text-xs)',
      background: t.bg,
      color: t.fg,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
const sizes = {
  sm: {
    pad: '6px 12px',
    font: 'var(--text-sm)'
  },
  md: {
    pad: '10px 16px',
    font: 'var(--text-base)'
  },
  lg: {
    pad: '13px 22px',
    font: 'var(--text-md)'
  }
};
const variants = {
  primary: {
    base: {
      background: 'var(--brand-primary)',
      color: 'var(--text-on-brand)',
      border: '1px solid transparent'
    },
    hover: {
      background: 'var(--brand-primary-hover)'
    },
    active: {
      background: 'var(--brand-primary-active)'
    }
  },
  secondary: {
    base: {
      background: 'var(--surface-card)',
      color: 'var(--brand-primary)',
      border: '1px solid var(--border-default)'
    },
    hover: {
      background: 'var(--surface-brand)'
    },
    active: {
      background: 'var(--brand-primary-subtle)'
    }
  },
  accent: {
    base: {
      background: 'var(--accent)',
      color: '#fff',
      border: '1px solid transparent'
    },
    hover: {
      background: 'var(--accent-hover)'
    },
    active: {
      background: 'var(--accent-hover)'
    }
  },
  ghost: {
    base: {
      background: 'transparent',
      color: 'var(--text-secondary)',
      border: '1px solid transparent'
    },
    hover: {
      background: 'var(--surface-sunken)'
    },
    active: {
      background: 'var(--border-subtle)'
    }
  },
  danger: {
    base: {
      background: 'var(--status-danger)',
      color: '#fff',
      border: '1px solid transparent'
    },
    hover: {
      background: 'var(--status-danger-strong)'
    },
    active: {
      background: 'var(--status-danger-strong)'
    }
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  children,
  onClick,
  style,
  ...rest
}) {
  const [state, setState] = React.useState('base');
  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;
  const styles = {
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: s.font,
    padding: s.pad,
    borderRadius: 'var(--radius-md)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'background .15s ease, transform .05s ease',
    opacity: disabled ? 0.5 : 1,
    transform: state === 'active' && !disabled ? 'scale(.98)' : 'scale(1)',
    ...v.base,
    ...(state === 'hover' && !disabled ? v.hover : {}),
    ...(state === 'active' && !disabled ? v.active : {}),
    ...style
  };
  return React.createElement('button', {
    disabled,
    onClick,
    style: styles,
    onMouseEnter: () => setState('hover'),
    onMouseLeave: () => setState('base'),
    onMouseDown: () => setState('active'),
    onMouseUp: () => setState('hover'),
    ...rest
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function Icon({
  name,
  size = 20,
  color = 'currentColor',
  style,
  ...rest
}) {
  const url = __iconUrl(name);
  return React.createElement('span', {
    'aria-hidden': 'true',
    style: {
      display: 'inline-block',
      width: size,
      height: size,
      backgroundColor: color,
      WebkitMaskImage: `url(${url})`,
      maskImage: `url(${url})`,
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
      flexShrink: 0,
      ...style
    },
    ...rest
  });
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function IconButton({
  icon,
  size = 'md',
  variant = 'ghost',
  label,
  style,
  ...rest
}) {
  const dims = {
    sm: 32,
    md: 40,
    lg: 48
  }[size] || 40;
  const iconSize = {
    sm: 16,
    md: 18,
    lg: 20
  }[size] || 18;
  const variants = {
    ghost: {
      background: 'transparent',
      color: 'var(--text-secondary)'
    },
    subtle: {
      background: 'var(--surface-sunken)',
      color: 'var(--text-primary)'
    },
    primary: {
      background: 'var(--brand-primary)',
      color: 'var(--text-on-brand)'
    }
  };
  const [hover, setHover] = React.useState(false);
  return React.createElement('button', {
    'aria-label': label,
    title: label,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: dims,
      height: dims,
      borderRadius: 'var(--radius-pill)',
      border: 'none',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background .15s ease',
      filter: hover ? 'brightness(0.94)' : 'none',
      ...variants[variant],
      ...style
    },
    ...rest
  }, React.createElement('span', {
    style: {
      display: 'inline-block',
      width: iconSize,
      height: iconSize,
      backgroundColor: 'currentColor',
      WebkitMaskImage: `url(${__iconUrl(icon)}`,
      maskImage: `url(${__iconUrl(icon)}`,
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat'
    }
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Tag({
  children,
  onRemove,
  style
}) {
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '4px 10px 4px 12px',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--surface-sunken)',
      border: '1px solid var(--border-subtle)',
      fontFamily: 'var(--font-numeric)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-secondary)',
      ...style
    }
  }, children, onRemove && React.createElement('button', {
    onClick: onRemove,
    'aria-label': 'remove',
    style: {
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--text-muted)',
      fontSize: '14px',
      lineHeight: 1,
      padding: 0
    }
  }, '\u00d7'));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/data/StatCard.jsx
try { (() => {
function StatCard({
  label,
  value,
  unit,
  delta,
  tone = 'neutral',
  icon
}) {
  const deltaColor = delta && delta.startsWith('-') ? 'var(--status-danger-strong)' : 'var(--status-success-strong)';
  const iconBg = {
    brand: 'var(--brand-primary-subtle)',
    warning: 'var(--status-warning-subtle)',
    danger: 'var(--status-danger-subtle)',
    neutral: 'var(--surface-sunken)'
  }[tone];
  const iconFg = {
    brand: 'var(--brand-primary)',
    warning: 'var(--status-warning-strong)',
    danger: 'var(--status-danger-strong)',
    neutral: 'var(--text-secondary)'
  }[tone];
  return React.createElement('div', {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      fontFamily: 'var(--font-body)'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, React.createElement('span', {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)',
      fontWeight: 600
    }
  }, label), icon && React.createElement('span', {
    style: {
      width: 36,
      height: 36,
      borderRadius: 'var(--radius-md)',
      background: iconBg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, React.createElement('span', {
    style: {
      width: 18,
      height: 18,
      backgroundColor: iconFg,
      WebkitMaskImage: `url(${__iconUrl(icon)}`,
      maskImage: `url(${__iconUrl(icon)}`,
      WebkitMaskSize: 'contain',
      maskSize: 'contain'
    }
  }))), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-numeric)',
      fontSize: 'var(--text-3xl)',
      fontWeight: 700,
      color: 'var(--text-primary)'
    }
  }, value, unit && React.createElement('span', {
    style: {
      fontSize: 'var(--text-md)',
      fontWeight: 500,
      color: 'var(--text-muted)'
    }
  }, ' ' + unit)), delta && React.createElement('span', {
    style: {
      fontSize: 'var(--text-xs)',
      fontFamily: 'var(--font-numeric)',
      color: deltaColor,
      fontWeight: 600
    }
  }, delta));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/data/StockLevelBar.jsx
try { (() => {
function StockLevelBar({
  label,
  current,
  max,
  unit = 'หน่วย'
}) {
  const pct = Math.max(0, Math.min(100, current / max * 100));
  const tone = pct < 20 ? 'var(--status-danger)' : pct < 50 ? 'var(--status-warning)' : 'var(--status-success)';
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: 'var(--font-body)'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 'var(--text-sm)'
    }
  }, React.createElement('span', {
    style: {
      color: 'var(--text-primary)',
      fontWeight: 600
    }
  }, label), React.createElement('span', {
    style: {
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-numeric)'
    }
  }, `${current}/${max} ${unit}`)), React.createElement('div', {
    style: {
      height: 8,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--color-neutral-200)',
      overflow: 'hidden'
    }
  }, React.createElement('div', {
    style: {
      height: '100%',
      width: `${pct}%`,
      background: tone,
      borderRadius: 'var(--radius-pill)',
      transition: 'width .2s ease'
    }
  })));
}
Object.assign(__ds_scope, { StockLevelBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StockLevelBar.jsx", error: String((e && e.message) || e) }); }

// components/data/Table.jsx
try { (() => {
function Table({
  columns = [],
  rows = []
}) {
  return React.createElement('table', {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)'
    }
  }, React.createElement('thead', {}, React.createElement('tr', {}, columns.map((c, i) => React.createElement('th', {
    key: i,
    style: {
      textAlign: 'left',
      padding: '10px 12px',
      color: 'var(--text-muted)',
      fontWeight: 600,
      fontSize: 'var(--text-xs)',
      borderBottom: '1px solid var(--border-default)',
      textTransform: 'uppercase',
      letterSpacing: '.02em'
    }
  }, c)))), React.createElement('tbody', {}, rows.map((row, ri) => React.createElement('tr', {
    key: ri,
    style: {
      background: ri % 2 ? 'var(--surface-sunken)' : 'var(--surface-card)'
    }
  }, row.map((cell, ci) => React.createElement('td', {
    key: ci,
    style: {
      padding: '12px',
      color: 'var(--text-primary)',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, cell))))));
}
Object.assign(__ds_scope, { Table });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Table.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
const tones = {
  success: {
    bg: 'var(--status-success-subtle)',
    fg: 'var(--status-success-strong)',
    icon: 'circle-check'
  },
  warning: {
    bg: 'var(--status-warning-subtle)',
    fg: 'var(--status-warning-strong)',
    icon: 'triangle-alert'
  },
  danger: {
    bg: 'var(--status-danger-subtle)',
    fg: 'var(--status-danger-strong)',
    icon: 'triangle-alert'
  },
  info: {
    bg: 'var(--status-info-subtle)',
    fg: 'var(--status-info-strong)',
    icon: 'info'
  }
};
function Alert({
  tone = 'info',
  title,
  children,
  style
}) {
  const t = tones[tone] || tones.info;
  return React.createElement('div', {
    style: {
      display: 'flex',
      gap: '12px',
      padding: '14px 16px',
      borderRadius: 'var(--radius-md)',
      background: t.bg,
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, React.createElement('span', {
    style: {
      width: 20,
      height: 20,
      backgroundColor: t.fg,
      flexShrink: 0,
      marginTop: 2,
      WebkitMaskImage: `url(${__iconUrl(t.icon)}`,
      maskImage: `url(${__iconUrl(t.icon)}`,
      WebkitMaskSize: 'contain',
      maskSize: 'contain'
    }
  }), React.createElement('div', {}, title && React.createElement('div', {
    style: {
      fontWeight: 700,
      color: t.fg,
      marginBottom: 2
    }
  }, title), React.createElement('div', {
    style: {
      color: 'var(--text-secondary)',
      fontSize: 'var(--text-sm)'
    }
  }, children)));
}
Object.assign(__ds_scope, { Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open,
  title,
  children,
  onClose,
  footer
}) {
  if (!open) return null;
  return React.createElement('div', {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(38,34,30,.45)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100
    },
    onClick: onClose
  }, React.createElement('div', {
    onClick: e => e.stopPropagation(),
    style: {
      width: 420,
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      padding: '24px',
      fontFamily: 'var(--font-body)'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '12px'
    }
  }, React.createElement('h3', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-lg)',
      margin: 0,
      color: 'var(--text-primary)'
    }
  }, title), React.createElement('button', {
    onClick: onClose,
    style: {
      border: 'none',
      background: 'transparent',
      fontSize: '20px',
      cursor: 'pointer',
      color: 'var(--text-muted)'
    }
  }, '\u00d7')), React.createElement('div', {
    style: {
      color: 'var(--text-secondary)',
      fontSize: 'var(--text-sm)',
      marginBottom: footer ? '20px' : 0
    }
  }, children), footer && React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '8px'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function Toast({
  tone = 'success',
  children,
  onClose,
  style
}) {
  const colors = {
    success: 'var(--status-success)',
    danger: 'var(--status-danger)',
    info: 'var(--status-info)',
    warning: 'var(--status-warning)'
  };
  return React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--color-neutral-900)',
      color: '#fff',
      boxShadow: 'var(--shadow-lg)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      ...style
    }
  }, React.createElement('span', {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: colors[tone] || colors.success,
      flexShrink: 0
    }
  }), React.createElement('span', {
    style: {
      flex: 1
    }
  }, children), onClose && React.createElement('button', {
    onClick: onClose,
    'aria-label': 'close',
    style: {
      border: 'none',
      background: 'transparent',
      color: 'rgba(255,255,255,.6)',
      cursor: 'pointer',
      fontSize: '16px'
    }
  }, '\u00d7'));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  label,
  children
}) {
  const [show, setShow] = React.useState(false);
  return React.createElement('span', {
    style: {
      position: 'relative',
      display: 'inline-flex'
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false)
  }, children, show && React.createElement('span', {
    style: {
      position: 'absolute',
      bottom: 'calc(100% + 8px)',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'var(--color-neutral-900)',
      color: '#fff',
      fontSize: 'var(--text-xs)',
      padding: '6px 10px',
      borderRadius: 'var(--radius-sm)',
      whiteSpace: 'nowrap',
      boxShadow: 'var(--shadow-md)',
      zIndex: 10
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  onChange,
  style
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      cursor: 'pointer',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-primary)',
      ...style
    }
  }, React.createElement('span', {
    onClick: () => onChange && onChange(!checked),
    style: {
      width: 20,
      height: 20,
      borderRadius: '6px',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: `1.5px solid ${checked ? 'var(--brand-primary)' : 'var(--border-default)'}`,
      background: checked ? 'var(--brand-primary)' : 'var(--surface-card)',
      transition: 'all .15s ease',
      flexShrink: 0
    }
  }, checked && React.createElement('span', {
    style: {
      width: 11,
      height: 11,
      backgroundColor: '#fff',
      WebkitMaskImage: 'url(' + __iconUrl('check') + ')',
      maskImage: 'url(' + __iconUrl('check') + ')',
      WebkitMaskSize: 'contain',
      maskSize: 'contain'
    }
  })), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function Input({
  label,
  placeholder,
  error,
  icon,
  type = 'text',
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return React.createElement('label', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, label && React.createElement('span', {
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 600,
      color: 'var(--text-secondary)'
    }
  }, label), React.createElement('span', {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, icon && React.createElement('span', {
    style: {
      position: 'absolute',
      left: 12,
      width: 16,
      height: 16,
      backgroundColor: 'var(--text-muted)',
      WebkitMaskImage: `url(${__iconUrl(icon)}`,
      maskImage: `url(${__iconUrl(icon)}`,
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat'
    }
  }), React.createElement('input', {
    type,
    placeholder,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      width: '100%',
      padding: icon ? '10px 12px 10px 36px' : '10px 12px',
      fontSize: 'var(--text-base)',
      fontFamily: 'var(--font-body)',
      borderRadius: 'var(--radius-md)',
      color: 'var(--text-primary)',
      border: `1px solid ${error ? 'var(--status-danger)' : focus ? 'var(--focus-ring)' : 'var(--border-default)'}`,
      outline: focus ? `2px solid ${error ? 'var(--status-danger-subtle)' : 'var(--brand-primary-subtle)'}` : 'none',
      background: 'var(--surface-card)',
      boxSizing: 'border-box'
    },
    ...rest
  })), error && React.createElement('span', {
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--status-danger-strong)'
    }
  }, error));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  checked,
  onChange,
  style
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      cursor: 'pointer',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-primary)',
      ...style
    }
  }, React.createElement('span', {
    onClick: () => onChange && onChange(),
    style: {
      width: 20,
      height: 20,
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: `1.5px solid ${checked ? 'var(--brand-primary)' : 'var(--border-default)'}`,
      background: 'var(--surface-card)',
      flexShrink: 0
    }
  }, checked && React.createElement('span', {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--brand-primary)'
    }
  })), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  options = [],
  value,
  onChange,
  style
}) {
  return React.createElement('label', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, label && React.createElement('span', {
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 600,
      color: 'var(--text-secondary)'
    }
  }, label), React.createElement('span', {
    style: {
      position: 'relative',
      display: 'flex'
    }
  }, React.createElement('select', {
    value,
    onChange,
    style: {
      width: '100%',
      padding: '10px 36px 10px 12px',
      fontSize: 'var(--text-base)',
      fontFamily: 'var(--font-body)',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-default)',
      background: 'var(--surface-card)',
      color: 'var(--text-primary)',
      appearance: 'none',
      boxSizing: 'border-box'
    }
  }, options.map((o, i) => React.createElement('option', {
    key: i,
    value: o.value ?? o
  }, o.label ?? o))), React.createElement('span', {
    style: {
      position: 'absolute',
      right: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      width: 14,
      height: 14,
      backgroundColor: 'var(--text-muted)',
      WebkitMaskImage: 'url(' + __iconUrl('chevron-down') + ')',
      maskImage: 'url(' + __iconUrl('chevron-down') + ')',
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      pointerEvents: 'none'
    }
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked,
  onChange,
  label,
  style
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      cursor: 'pointer',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-primary)',
      ...style
    }
  }, React.createElement('span', {
    onClick: () => onChange && onChange(!checked),
    style: {
      width: 40,
      height: 24,
      borderRadius: 'var(--radius-pill)',
      position: 'relative',
      flexShrink: 0,
      background: checked ? 'var(--brand-primary)' : 'var(--color-neutral-300)',
      transition: 'background .15s ease'
    }
  }, React.createElement('span', {
    style: {
      position: 'absolute',
      top: 3,
      left: checked ? 19 : 3,
      width: 18,
      height: 18,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-sm)',
      transition: 'left .15s ease'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  tabs = [],
  active,
  onChange
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      gap: '4px',
      borderBottom: '1px solid var(--border-subtle)',
      fontFamily: 'var(--font-display)'
    }
  }, tabs.map((t, i) => {
    const isActive = (active ?? 0) === i;
    return React.createElement('button', {
      key: i,
      onClick: () => onChange && onChange(i),
      style: {
        padding: '10px 16px',
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        fontWeight: 600,
        fontSize: 'var(--text-sm)',
        color: isActive ? 'var(--brand-primary)' : 'var(--text-muted)',
        borderBottom: `2px solid ${isActive ? 'var(--brand-primary)' : 'transparent'}`,
        marginBottom: '-1px',
        transition: 'color .15s ease'
      }
    }, t);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/stock-dashboard/DashboardScreen.jsx
try { (() => {
function DashboardScreen() {
  const {
    StatCard,
    StockLevelBar,
    Table,
    Badge,
    Alert,
    Button,
    Icon,
    Tabs,
    Dialog,
    Input,
    Select,
    Toast
  } = window.DesignSystem_c47d05;
  const [tab, setTab] = React.useState(0);
  const [search, setSearch] = React.useState('');
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const [meds, setMeds] = React.useState([{
    name: 'พาราเซตามอล 500mg',
    lot: 'TH-2026-0819',
    qty: 12,
    max: 100,
    unit: 'กล่อง',
    status: 'warning',
    statusText: 'ใกล้หมด'
  }, {
    name: 'อะม็อกซีซิลลิน 250mg',
    lot: 'TH-2026-0512',
    qty: 48,
    max: 100,
    unit: 'กล่อง',
    status: 'success',
    statusText: 'พร้อมใช้'
  }, {
    name: 'ORS ผงเกลือแร่',
    lot: 'TH-2026-0203',
    qty: 88,
    max: 100,
    unit: 'ซอง',
    status: 'success',
    statusText: 'พร้อมใช้'
  }, {
    name: 'ยาแก้แพ้ คลอเฟนิรามีน',
    lot: 'TH-2025-1140',
    qty: 6,
    max: 80,
    unit: 'ขวด',
    status: 'danger',
    statusText: 'ใกล้หมดอายุ'
  }]);
  const [form, setForm] = React.useState({
    name: '',
    lot: '',
    qty: '',
    unit: 'กล่อง'
  });
  React.useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);
  const filtered = meds.filter(m => tab === 0 || tab === 1 && m.status === 'warning' || tab === 2 && m.status === 'danger').filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.lot.toLowerCase().includes(search.toLowerCase()));
  const submitStock = () => {
    if (!form.name || !form.qty) return;
    setMeds(ms => [{
      name: form.name,
      lot: form.lot || '—',
      qty: Number(form.qty),
      max: Math.max(Number(form.qty), 100),
      unit: form.unit,
      status: 'success',
      statusText: 'พร้อมใช้'
    }, ...ms]);
    setDialogOpen(false);
    setForm({
      name: '',
      lot: '',
      qty: '',
      unit: 'กล่อง'
    });
    setToast('บันทึกรับเข้าสต็อกสำเร็จ');
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(window.TopBar, {
    search: search,
    onSearchChange: setSearch,
    alerts: ['พาราเซตามอล 500mg เหลือ 12 กล่อง', 'ยาแก้แพ้ คลอเฟนิรามีน ใกล้หมดอายุใน 15 วัน']
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '28px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-2xl)',
      fontWeight: 700,
      color: 'var(--text-primary)',
      margin: 0
    }
  }, "\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35, \u0E2A\u0E21\u0E28\u0E23\u0E35 \uD83D\uDC4B"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)',
      margin: '4px 0 0'
    }
  }, "\u0E20\u0E32\u0E1E\u0E23\u0E27\u0E21\u0E2A\u0E15\u0E47\u0E2D\u0E01\u0E40\u0E27\u0E0A\u0E20\u0E31\u0E13\u0E11\u0E4C\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 26 \u0E2A.\u0E04. 2569")), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => setDialogOpen(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "package-plus",
    size: 16,
    color: "#fff"
  }), "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E23\u0E31\u0E1A\u0E40\u0E02\u0E49\u0E32")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: '16px'
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    label: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14",
    value: meds.length,
    unit: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23",
    tone: "brand",
    icon: "package",
    delta: "+42 \u0E40\u0E14\u0E37\u0E2D\u0E19\u0E19\u0E35\u0E49"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "\u0E43\u0E01\u0E25\u0E49\u0E2B\u0E21\u0E14",
    value: meds.filter(m => m.status === 'warning').length,
    unit: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23",
    tone: "warning",
    icon: "triangle-alert",
    delta: "+3 \u0E08\u0E32\u0E01\u0E40\u0E14\u0E37\u0E2D\u0E19\u0E01\u0E48\u0E2D\u0E19"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "\u0E43\u0E01\u0E25\u0E49\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38",
    value: meds.filter(m => m.status === 'danger').length,
    unit: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23",
    tone: "danger",
    icon: "calendar-clock",
    delta: "-1 \u0E08\u0E32\u0E01\u0E40\u0E14\u0E37\u0E2D\u0E19\u0E01\u0E48\u0E2D\u0E19"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "\u0E40\u0E1A\u0E34\u0E01\u0E08\u0E48\u0E32\u0E22\u0E40\u0E14\u0E37\u0E2D\u0E19\u0E19\u0E35\u0E49",
    value: "386",
    unit: "\u0E04\u0E23\u0E31\u0E49\u0E07",
    tone: "neutral",
    icon: "clipboard-list",
    delta: "+18 \u0E08\u0E32\u0E01\u0E40\u0E14\u0E37\u0E2D\u0E19\u0E01\u0E48\u0E2D\u0E19"
  })), /*#__PURE__*/React.createElement(Alert, {
    tone: "warning",
    title: "\u0E04\u0E27\u0E23\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23"
  }, "\u0E21\u0E35\u0E22\u0E32 ", meds.filter(m => m.status === 'danger').length, " \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E43\u0E01\u0E25\u0E49\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38\u0E20\u0E32\u0E22\u0E43\u0E19 30 \u0E27\u0E31\u0E19 \u0E41\u0E25\u0E30 ", meds.filter(m => m.status === 'warning').length, " \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E15\u0E48\u0E33\u0E01\u0E27\u0E48\u0E32\u0E08\u0E38\u0E14\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr',
      gap: '20px',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 20px 0'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    tabs: ['รายการยาทั้งหมด', 'ใกล้หมด', 'ใกล้หมดอายุ'],
    active: tab,
    onChange: setTab
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 20px 16px'
    }
  }, filtered.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 0',
      textAlign: 'center',
      color: 'var(--text-muted)',
      fontSize: 'var(--text-sm)'
    }
  }, "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E17\u0E35\u0E48\u0E04\u0E49\u0E19\u0E2B\u0E32") : /*#__PURE__*/React.createElement(Table, {
    columns: ['ชื่อยา', 'ล็อต', 'คงเหลือ', 'สถานะ'],
    rows: filtered.map(m => [m.name, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-numeric)',
        color: 'var(--text-muted)'
      }
    }, m.lot), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-numeric)'
      }
    }, m.qty, " ", m.unit), /*#__PURE__*/React.createElement(Badge, {
      tone: m.status
    }, m.statusText)])
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-md)',
      margin: 0,
      color: 'var(--text-primary)'
    }
  }, "\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E2A\u0E15\u0E47\u0E2D\u0E01\u0E40\u0E17\u0E35\u0E22\u0E1A\u0E40\u0E1B\u0E49\u0E32"), meds.slice(0, 4).map(m => /*#__PURE__*/React.createElement(StockLevelBar, {
    key: m.name,
    label: m.name,
    current: m.qty,
    max: m.max,
    unit: m.unit
  }))))), /*#__PURE__*/React.createElement(Dialog, {
    open: dialogOpen,
    title: "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E23\u0E31\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E15\u0E47\u0E2D\u0E01",
    onClose: () => setDialogOpen(false),
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: () => setDialogOpen(false)
    }, "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      onClick: submitStock
    }, "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01"))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '14px'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "\u0E0A\u0E37\u0E48\u0E2D\u0E22\u0E32",
    placeholder: "\u0E40\u0E0A\u0E48\u0E19 \u0E1E\u0E32\u0E23\u0E32\u0E40\u0E0B\u0E15\u0E32\u0E21\u0E2D\u0E25 500mg",
    value: form.name,
    onChange: e => setForm(f => ({
      ...f,
      name: e.target.value
    }))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '12px'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "\u0E08\u0E33\u0E19\u0E27\u0E19",
    type: "number",
    placeholder: "0",
    value: form.qty,
    onChange: e => setForm(f => ({
      ...f,
      qty: e.target.value
    })),
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Select, {
    label: "\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E19\u0E31\u0E1A",
    options: ['กล่อง', 'ขวด', 'เม็ด', 'ซอง'],
    value: form.unit,
    onChange: e => setForm(f => ({
      ...f,
      unit: e.target.value
    })),
    style: {
      flex: 1
    }
  })), /*#__PURE__*/React.createElement(Input, {
    label: "\u0E40\u0E25\u0E02\u0E25\u0E47\u0E2D\u0E15",
    placeholder: "TH-2026-XXXX",
    value: form.lot,
    onChange: e => setForm(f => ({
      ...f,
      lot: e.target.value
    }))
  }))), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      bottom: 24,
      right: 24,
      zIndex: 200
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: "success",
    onClose: () => setToast(null)
  }, toast)));
}
window.DashboardScreen = DashboardScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/stock-dashboard/DashboardScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/stock-dashboard/Sidebar.jsx
try { (() => {
function Sidebar({
  active = 'dashboard',
  onNavigate
}) {
  const {
    Icon
  } = window.DesignSystem_c47d05;
  const items = [{
    key: 'dashboard',
    label: 'ภาพรวม',
    icon: 'layout-dashboard'
  }, {
    key: 'medicines',
    label: 'รายการยา',
    icon: 'pill'
  }, {
    key: 'transactions',
    label: 'รับเข้า-จ่ายออก',
    icon: 'clipboard-list'
  }, {
    key: 'reports',
    label: 'รายงาน',
    icon: 'trending-down'
  }, {
    key: 'settings',
    label: 'ตั้งค่า',
    icon: 'settings'
  }];
  const [hover, setHover] = React.useState(null);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 240,
      background: 'var(--color-teal-900)',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 0',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '0 24px 24px',
      borderBottom: '1px solid rgba(255,255,255,.12)',
      marginBottom: '16px'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "pill",
    size: 22,
    color: "var(--color-teal-200)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: '18px',
      lineHeight: 1.2
    }
  }, "\u0E2B\u0E21\u0E2D\u0E19\u0E49\u0E2D\u0E07\u0E41\u0E2D\u0E19")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '2px',
      padding: '0 12px'
    }
  }, items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.key,
    onClick: () => onNavigate && onNavigate(it.key),
    onMouseEnter: () => setHover(it.key),
    onMouseLeave: () => setHover(null),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '11px 12px',
      borderRadius: '10px',
      cursor: 'pointer',
      background: active === it.key ? 'rgba(255,255,255,.14)' : hover === it.key ? 'rgba(255,255,255,.06)' : 'transparent',
      color: active === it.key ? '#fff' : 'rgba(255,255,255,.7)',
      fontFamily: 'var(--font-body)',
      fontSize: '14px',
      fontWeight: active === it.key ? 600 : 400,
      transition: 'background .15s ease'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.icon,
    size: 18,
    color: active === it.key ? '#fff' : 'rgba(255,255,255,.55)'
  }), it.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      padding: '0 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '11px 12px',
      color: 'rgba(255,255,255,.55)',
      fontFamily: 'var(--font-body)',
      fontSize: '14px',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "log-out",
    size: 18,
    color: "rgba(255,255,255,.55)"
  }), "\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E30\u0E1A\u0E1A")));
}
window.Sidebar = Sidebar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/stock-dashboard/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/stock-dashboard/TopBar.jsx
try { (() => {
function TopBar({
  search,
  onSearchChange,
  alerts = []
}) {
  const {
    Input,
    IconButton
  } = window.DesignSystem_c47d05;
  const [open, setOpen] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '16px 28px',
      background: 'var(--surface-card)',
      borderBottom: '1px solid var(--border-subtle)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      maxWidth: 360
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "\u0E04\u0E49\u0E19\u0E2B\u0E32\u0E0A\u0E37\u0E48\u0E2D\u0E22\u0E32, \u0E25\u0E47\u0E2D\u0E15...",
    icon: "search",
    value: search,
    onChange: e => onSearchChange && onSearchChange(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "bell",
    label: "\u0E01\u0E32\u0E23\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19",
    variant: "subtle",
    onClick: () => setOpen(o => !o)
  }), alerts.length > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      right: 2,
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: 'var(--status-danger)'
    }
  }), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '110%',
      right: 0,
      width: 280,
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)',
      padding: '8px',
      zIndex: 20
    }
  }, alerts.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: '10px 12px',
      borderRadius: 'var(--radius-sm)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-primary)',
      borderBottom: i < alerts.length - 1 ? '1px solid var(--border-subtle)' : 'none'
    }
  }, a)), alerts.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 12px',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)'
    }
  }, "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E01\u0E32\u0E23\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      paddingLeft: '12px',
      borderLeft: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'var(--brand-primary-subtle)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      backgroundColor: 'var(--brand-primary)',
      WebkitMaskImage: 'url(' + __iconUrl('user') + ')',
      maskImage: 'url(' + __iconUrl('user') + ')',
      WebkitMaskSize: 'contain',
      maskSize: 'contain'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '13px',
      lineHeight: 1.3
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, "\u0E2A\u0E21\u0E28\u0E23\u0E35 \u0E43\u0E08\u0E14\u0E35"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48 \u0E23\u0E1E.\u0E2A\u0E15."))));
}
window.TopBar = TopBar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/stock-dashboard/TopBar.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.StockLevelBar = __ds_scope.StockLevelBar;

__ds_ns.Table = __ds_scope.Table;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
