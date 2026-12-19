/**
 * =========================================================================
 * HANZIGO — LOSSLESS DOM UI TRANSLATOR (VI ↔ ZH)
 * =========================================================================
 * - Chỉ hoạt động khi người dùng chọn chế độ "中" (zh).
 * - Lưu nguyên bản tiếng Việt trong WeakMap để hoàn nguyên 100% khi về "VI".
 * - Tuyệt đối không dùng innerHTML, không đụng vào giá trị <input>/<textarea>.
 * =========================================================================
 */

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'SVG', 'PATH']);
const ATTRS_TO_TRANSLATE = ['placeholder', 'title', 'aria-label'];

const originalTextMap = new WeakMap();
const originalAttrMap = new WeakMap(); // element -> Map<attrName, originalValue>

let activeObserver = null;
let rafId = null;
let activeDict = null;

function translateString(raw, dict) {
  if (!raw || !dict) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  // Bỏ qua chuỗi thuần chữ Hán/số/ký tự không chứa chữ cái tiếng Việt/Latin
  if (!/[A-Za-zÀ-ỹ]/.test(trimmed)) return null;

  // 1. Khớp nguyên cụm chính xác
  if (dict.exact[trimmed]) {
    const leading = raw.match(/^\s*/)?.[0] || '';
    const trailing = raw.match(/\s*$/)?.[0] || '';
    return leading + dict.exact[trimmed] + trailing;
  }

  // 2. Xử lý mẫu "X bài" / "X ngày" / "X từ" / "Cấu trúc X/Y"
  let replaced = trimmed;
  let changed = false;

  const numUnitPatterns = [
    [/^(\d+)\s+bài$/i, '$1 课'],
    [/^(\d+)\s+từ$/i, '$1 词'],
    [/^(\d+)\s+chữ$/i, '$1 字'],
    [/^(\d+)\s+ngày$/i, '$1 天'],
    [/^(\d+)\s+câu$/i, '$1 题'],
    [/^(\d+)\s+nét$/i, '$1 画'],
    [/^Bài\s+#?(\d+)$/i, '第 $1 课'],
    [/^Cấu trúc\s+(\d+)\/(\d+)$/i, '句型 $1/$2'],
    [/^Thẻ\s+(\d+)\s*\/\s*(\d+)$/i, '卡片 $1/$2'],
    [/^HSK\s+(\d+)\s*\(Dễ\)$/i, 'HSK $1 (初级)'],
    [/^HSK\s+(\d+)\s*\(Vừa\)$/i, 'HSK $1 (中初)'],
    [/^HSK\s+(\d+)\s*\(Khó\)$/i, 'HSK $1 (中级)'],
    [/^HSK\s+(\d+)\s*\(Master\)$/i, 'HSK $1 (中高)'],
    [/^HSK\s+(\d+)\s*\(Cao cấp\)$/i, 'HSK $1 (高级)'],
    [/^HSK\s+(\d+)\s*\(Bậc thầy\)$/i, 'HSK $1 (精通)'],
    [/^Tất cả\s*\((\d+)\)$/i, '全部 ($1)'],
    [/^Luyện nhanh\s*\((\d+)\/cấp\)$/i, '快速练习 ($1/级)'],
  ];

  for (const [re, fmt] of numUnitPatterns) {
    if (re.test(replaced)) {
      replaced = replaced.replace(re, fmt);
      changed = true;
      break;
    }
  }

  // 3. Khớp cụm phụ dài -> ngắn cho các nhãn ghép (chỉ thay thế khi có dấu tiếng Việt hoặc cụm quen thuộc)
  if (!changed) {
    for (const [vi, zh] of dict.subphrases) {
      if (replaced.includes(vi)) {
        replaced = replaced.split(vi).join(zh);
        changed = true;
      }
    }
  }

  if (!changed) return null;
  const leading = raw.match(/^\s*/)?.[0] || '';
  const trailing = raw.match(/\s*$/)?.[0] || '';
  return leading + replaced + trailing;
}

function shouldSkipElement(el) {
  if (!el || el.nodeType !== 1) return true;
  if (SKIP_TAGS.has(el.tagName)) return true;
  if (el.hasAttribute('data-no-i18n')) return true;
  if (el.isContentEditable) return true;
  return false;
}

function translateNodeTree(root, dict) {
  if (!root || !dict || typeof document === 'undefined') return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode(node) {
      if (node.nodeType === 1) {
        if (shouldSkipElement(node)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
      if (node.nodeType === 3) {
        const parent = node.parentElement;
        if (!parent || shouldSkipElement(parent)) return NodeFilter.FILTER_REJECT;
        // Không chạm vào giá trị trong textarea
        if (parent.tagName === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
      return NodeFilter.FILTER_SKIP;
    },
  });

  let current = walker.currentNode;
  while (current) {
    if (current.nodeType === 3) {
      const val = current.nodeValue;
      if (val && val.trim()) {
        const nextVal = translateString(val, dict);
        if (nextVal && nextVal !== val) {
          if (!originalTextMap.has(current)) {
            originalTextMap.set(current, val);
          }
          current.nodeValue = nextVal;
        }
      }
    } else if (current.nodeType === 1) {
      for (const attr of ATTRS_TO_TRANSLATE) {
        const attrVal = current.getAttribute(attr);
        if (!attrVal) continue;
        const nextAttr = translateString(attrVal, dict);
        if (nextAttr && nextAttr !== attrVal) {
          let map = originalAttrMap.get(current);
          if (!map) {
            map = new Map();
            originalAttrMap.set(current, map);
          }
          if (!map.has(attr)) {
            map.set(attr, attrVal);
          }
          current.setAttribute(attr, nextAttr);
        }
      }
    }
    current = walker.nextNode();
  }
}

function restoreNodeTree(root) {
  if (!root || typeof document === 'undefined') return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let current = walker.currentNode;
  while (current) {
    if (current.nodeType === 3 && originalTextMap.has(current)) {
      current.nodeValue = originalTextMap.get(current);
      originalTextMap.delete(current);
    } else if (current.nodeType === 1 && originalAttrMap.has(current)) {
      const map = originalAttrMap.get(current);
      for (const [attr, orig] of map.entries()) {
        current.setAttribute(attr, orig);
      }
      originalAttrMap.delete(current);
    }
    current = walker.nextNode();
  }
}

export function applyZhUiTranslation(exactMap, subphrasesList) {
  if (typeof document === 'undefined' || !document.body) return;

  activeDict = {
    exact: exactMap || {},
    subphrases: (subphrasesList || []).slice().sort((a, b) => b[0].length - a[0].length),
  };

  if (activeObserver) {
    activeObserver.disconnect();
    activeObserver = null;
  }

  translateNodeTree(document.body, activeDict);

  if (typeof MutationObserver !== 'undefined') {
    activeObserver = new MutationObserver(() => {
      if (rafId !== null || !activeDict) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (activeDict && document.body) {
          activeObserver?.disconnect();
          translateNodeTree(document.body, activeDict);
          activeObserver?.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
          });
        }
      });
    });

    activeObserver.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }
}

export function revertToVietnameseUi() {
  activeDict = null;
  if (rafId !== null && typeof window !== 'undefined') {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (activeObserver) {
    activeObserver.disconnect();
    activeObserver = null;
  }
  if (typeof document !== 'undefined' && document.body) {
    restoreNodeTree(document.body);
  }
}
