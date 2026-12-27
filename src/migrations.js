import { normName } from './lib.js';

// One-time stock updates for the original kitchen (its items keep the ids they were first created with).
// They run once per saved inventory, on whichever device opens it first; the applied ids travel with the synced data.
const LEGACY_ID = /^(dry|shamai|salads|frozen)-\d+$/;
export const isLegacyState = (items) => items.some((i) => LEGACY_ID.test(i.id));

const SUPPLIER = 'אריזות ירושלים';

// A delivery: each line adds `qty` to the existing item called `into` (default: the line's own name), or becomes a new item.
const RECEIPTS = [
  {
    id: 'receipt-783548',
    date: '2026-11-11',
    invoice: '783548',
    supplier: 'ר. שמאי',
    category: 'shamai',
    lines: [
      { name: "מפות ניילון לבן H.D. 2/50 (צהוב)", qty: 50, price: 6.9 },
      { name: "אקונומיקה ריחנית 4 ליטר 3% שיאון", qty: 16, price: 6.5, into: "אקונומיקה - יחי'" },
      { name: "מפה גליל מעוטרת לבן זהב 1.2/30 מטר", qty: 6, price: 26.9 },
      { name: "מפה גליל מעוטרת קרם שחור 1.2/30 מטר", qty: 6, price: 26.9 },
      { name: "צלחות גדול 50 יח' עבות במיוחד", qty: 160, price: 4.9, into: "צלחות גדול", stockQty: 4 },
      { name: "מרקיות 25 יח' עבות במיוחד", qty: 120, price: 3, into: "מרקיות", stockQty: 3 },
      { name: "כפיות איכותי 100 יח' PP", qty: 80, price: 2.4, into: "כפיות", stockQty: 2 },
      { name: "גסטרונום 50 יח' בקר' אופל", qty: 100, price: 2.5, into: "גסטרונום", stockQty: 2 },
      { name: "מכסה לגסטרונום", qty: 50, price: 1.5, into: "מכסים לגסטרונום", stockQty: 1 },
      { name: "נייר טואלט 250X36 נרקיס", qty: 540, price: 1.75, into: "נייר טואלט 250X36 (נרקיס)" },
      { name: "נייר ידיים 1200 צר", qty: 3, price: 55 },
      { name: "נייר טישו ג'מבו 12X120 (מתנה)", qty: 8, price: 0.1, total: 0, into: "טישו" },
      { name: "כוסות קרטון 8B איכותית 50 יח'", qty: 140, price: 2.9, into: "כוסות קרטון", stockQty: 7 },
      { name: "כוסות פלסטיק אקו 100 יח' 180cc", qty: 180, price: 2, into: "כוסות קר", stockQty: 6 },
      { name: "מתקן חשמלי למפיץ ריח", qty: 2, price: 28 },
      { name: "מטאטא כביש 60 ס\"מ", qty: 2, price: 22.9 },
      { name: "סוללה AAA 1.5V", qty: 10, price: 4.5, into: "בטריות" },
    ],
  },
  {
    id: 'receipt-661303',
    date: '2026-11-30',
    invoice: '661303',
    supplier: SUPPLIER,
    lines: [
      { name: "קפה נמס רד מאג 200 גר' צנצנת", qty: 30, price: 21 },
      { name: "מיונז 5 ק\"ג תלמה", qty: 3, price: 88 },
      { name: "תבלין לפיצה 1 ק\"ג", qty: 1, price: 19.5 },
      { name: "שוקוצ'ינו 1 ק\"ג ברמן שקית", qty: 10, price: 9.8, into: "שוקוצ'ינו 1 ק\"ג ברמן" },
      { name: "שמן קנולה 1 ליטר בד\"ץ רויאמיל", qty: 30, price: 5.9 },
      { name: "שמן קנולה 5 ליטר רויאמיל", qty: 9, price: 29 },
      { name: "כריות נוגט 686 גר' תלמה", qty: 10, price: 30 },
      { name: "קורנפלקס 850 גרם תלמה", qty: 24, price: 18.9 },
      { name: "סירופ ענבים 4 ליטר רויאמיל", qty: 4, price: 21, into: ["סירופ ענבים 4 ליטר רויאמיל", "פטל בטעמים"] },
      { name: "סירופ פטל 4 ליטר רויאמיל", qty: 4, price: 21, into: ["סירופ פטל 4 ליטר רויאמיל", "פטל בטעמים"] },
      { name: "סירופ תות שדה 4 ליטר רויאמיל", qty: 4, price: 21, into: ["סירופ תות שדה 4 ליטר רויאמיל", "פטל בטעמים"] },
      { name: "סירופ משמש 4 ליטר רויאמיל", qty: 4, price: 21, into: ["סירופ משמש 4 ליטר רויאמיל", "פטל בטעמים"] },
      { name: "סירופ אננס 4 ליטר רויאמיל", qty: 4, price: 21, into: ["סירופ אננס 4 ליטר רויאמיל", "פטל בטעמים"] },
      { name: "רסק עגבניות 28% 3 ק\"ג רויאמיל בד\"ץ פסח", qty: 12, price: 19.5 },
      { name: "טונה 900 ג' שמן בד\"ץ רויאמיל", qty: 24, price: 19.9 },
      { name: "תירוש רויאמיל 1 ליטר 100% טבעי", qty: 60, price: 9.5, into: "תירוש רויאמיל בד\"ץ 1 ליטר טבעי" },
      { name: "יין קברנה סוביניון רויאמיל 750 מ\"ל", qty: 36, price: 14 },
      { name: "פקדון פחית/בקבוק 12 יח'", qty: 8, price: 3.05, total: 24.38, noStock: true },
    ],
  },
  {
    id: 'receipt-659588',
    date: '2026-11-08',
    invoice: '659588',
    supplier: SUPPLIER,
    lines: [
      { name: "ממרח שוקולד מנות 120 יח'", qty: 120, price: 0.65 },
      { name: "ריבה מנות אפרסק 120 יח'", qty: 120, price: 0.44, into: "ריבה מנות 120 יח'" },
      { name: "ריבה מנות אוכמניות 120 יח'", qty: 120, price: 0.44, into: "ריבה מנות 120 יח'" },
      { name: 'מלח עבה 1 ק"ג (12 במארז)', qty: 12, price: 1.5, into: "מלח שולחן 1 ק\"ג (12 יח')" },
      { name: 'טונה פאוץ 1 ק"ג בד"ץ יבנה', qty: 12, price: 19.5 },
      { name: "קפה נמס רד מאג 200 גר' צנצנת", qty: 12, price: 21 },
      { name: 'מיונז 5 ק"ג תלמה', qty: 3, price: 88 },
      { name: "חלבה 500 גר' בלוק אחדות", qty: 24, price: 8.5 },
      { name: "שיפקה 600 גר' בני דרום", qty: 12, price: 4.4 },
      { name: 'גריל עוף 1 ק"ג', qty: 1, price: 15 },
      { name: 'פלפל שחור גרוס 1 ק"ג ברמן', qty: 1, price: 33 },
      { name: 'פלפל שחור טחון 1 ק"ג ברמן', qty: 2, price: 27 },
      { name: 'פפריקה מתוקה 1 ק"ג', qty: 3, price: 11.9 },
      { name: 'פלפל שאטה גרוס 1 ק"ג', qty: 2, price: 22 },
      { name: 'עגבניות מרוסקות 3 ק"ג פריניר בד"ץ', qty: 12, price: 17.5 },
      { name: 'טבעות ירוק יבנה 9 ליטר', qty: 3, price: 95, into: 'זיתים ירוק יבנה 9 ליטר' },
      { name: 'שמן זית כתית מעולה 3 ליטר רויאמיל', qty: 3, price: 105 },
      { name: 'שמן קנולה 1 ליטר בד"ץ רויאמיל', qty: 30, price: 5.9 },
      { name: 'שמן קנולה 5 ליטר רויאמיל', qty: 9, price: 29 },
      { name: 'מיץ לימון 4 ליטר אריזות ירושלים', qty: 3, price: 9.9 },
      { name: 'מרק בול פטריות אוסם 1 ק"ג', qty: 2, price: 18 },
      { name: 'קורנפלקס 850 גרם תלמה', qty: 32, price: 18.9 },
      { name: 'סירופ פטל 4 ליטר רויאמיל', qty: 4, price: 21, into: 'פטל בטעמים' },
      { name: 'סירופ מנגו 4 ליטר רויאמיל', qty: 4, price: 21, into: 'פטל בטעמים' },
      { name: 'סירופ משמש 4 ליטר רויאמיל', qty: 4, price: 21, into: 'פטל בטעמים' },
      { name: 'רסק עגבניות 28% 3 ק"ג רויאמיל בד"ץ פסח', qty: 12, price: 19.5 },
      { name: 'סוכר בד"ץ 1 ק"ג שטרודל (10 ק"ג)', qty: 40, price: 3.2 },
    ],
  },
  {
    id: 'receipt-662495',
    date: '2026-12-14',
    invoice: '662495',
    supplier: SUPPLIER,
    lines: [
      { name: "מיונז 5 ק\"ג תלמה", qty: 3, price: 88 },
      { name: "טחינה 3 ק\"ג אחדות", qty: 16, price: 45 },
      { name: "חלבה 500 גר' בלוק אחדות", qty: 24, price: 8.5 },
      { name: "שיפקה 600 גר' בני דרום", qty: 24, price: 4.4 },
      { name: "מלפפון מלח 30-36 ק\"ג בני דרום", qty: 6, price: 16 },
      { name: "גריל עוף 1 ק\"ג", qty: 1, price: 15 },
      { name: "פלפל שחור גרוס 1 ק\"ג ברמן", qty: 1, price: 33 },
      { name: "מלח לימון 1 ק\"ג", qty: 2, price: 9.5 },
      { name: "אבקת שום 1 ק\"ג ברמן", qty: 2, price: 15 },
      { name: "שקדי מרק 400 גר' מנה", qty: 40, price: 5.5 },
      { name: "טבעות ירוק יבנה 9 ליטר", qty: 3, price: 95, into: "זיתים ירוק יבנה 9 ליטר" },
      { name: "רוטב טריאקי 4 ליטר מיטב", qty: 4, price: 42 },
      { name: "גריסי פנינה סלקטד 1 ק\"ג מיה", qty: 12, price: 7.8, into: "גריסי פנינה ואקום 1 ק\"ג מיה" },
      { name: "מיץ לימון 4 ליטר אריזות ירושלים", qty: 3, price: 9.9 },
      { name: "סוכר בד\"ץ 1 ק\"ג שטרודל (10 ק\"ג)", qty: 50, price: 3.2 },
    ],
  },
  {
    id: 'receipt-787445',
    date: '2026-12-15',
    invoice: '787445',
    supplier: 'ר. שמאי',
    category: 'shamai',
    lines: [
      { name: "מפות ניילון לבן H.D. 2/50 (צהוב)", qty: 75.95, price: 6.9, total: 524.06 },
      { name: "רצפות שטיפה יומי 255 4 ליטר סנו", qty: 4, price: 14.9, into: "סבון רצפות איכותי יותר" },
      { name: "אקונומיקה ריחנית 4 ליטר 3% שיאון", qty: 16, price: 6.5, into: "אקונומיקה - יחי'" },
      { name: "שמפו רצפות פרחים קלינס 4 ליטר", qty: 12, price: 9.9, into: "סבון רצפות" },
      { name: "צלחות גדול 50 יח' עבות במיוחד", qty: 160, price: 4.9, into: "צלחות גדול", stockQty: 4 },
      { name: "נייר טואלט 250X36 נרקיס", qty: 720, price: 1.75, into: "נייר טואלט 250X36 (נרקיס)" },
      { name: "מקלות עץ ארוך 1.5 מטר איכותי", qty: 30, price: 3.9, into: "מקלות", stockQty: 1 },
      { name: "כוסות קרטון 8B איכותית 50 יח'", qty: 200, price: 2.9, into: "כוסות קרטון", stockQty: 10 },
      { name: "כוסות פלסטיק אקו 100 יח' 180cc", qty: 300, price: 2, into: "כוסות קר", stockQty: 10 },
      { name: "מטאטא ג'וליה", qty: 24, price: 3.5 },
      { name: "מיכלים 4.5 ק\"ג", qty: 50, price: 1.5 },
      { name: "מיכלים 3 ק\"ג", qty: 60, price: 1.15 },
      { name: "גביע CC 1000 ספלאש PP בלי מכסה", qty: 500, price: 0.28 },
      { name: "מכסה לגביע 270/500/1000 PET גדול", qty: 1000, price: 0.08 },
    ],
  },
];

const round2 = (n) => Math.round(n * 100) / 100;

function receive(state, r) {
  // Already recorded by hand (same invoice and supplier in the history): just mark it as applied.
  if (state.orders.some((o) => o.invoice === r.invoice && o.supplier === r.supplier)) {
    return { ...state, applied: [...state.applied, r.id] };
  }
  let items = state.items;
  const rows = [];
  r.lines.forEach((line, k) => {
    const stockQty = line.stockQty ?? line.qty; // what the stock is counted in can differ from the invoice unit (e.g. cartons)
    const candidates = [].concat(line.into || [], line.name).map(normName);
    const target = line.noStock ? null : candidates.map((n) => items.find((i) => normName(i.name) === n)).find(Boolean);
    if (line.noStock) {
      // e.g. a bottle deposit: part of the order history, not of the stock
    } else if (target) {
      items = items.map((i) => {
        if (i !== target) return i;
        const quantity = round2((i.quantity ?? 0) + stockQty);
        const known = new Set([normName(i.name), ...(i.aliases || []).map(normName)]);
        const newer = !i.lastOrderDate || r.date >= i.lastOrderDate;
        return {
          ...i, quantity, max: Math.max(i.max || 1, quantity), ...(newer ? { lastOrderQty: line.qty, lastOrderDate: r.date } : {}),
          aliases: known.has(normName(line.name)) ? i.aliases : [...(i.aliases || []), line.name],
        };
      });
    } else {
      items = [...items, {
        id: `${r.id}-${k + 1}`, name: line.name, category: r.category || 'dry', quantity: stockQty, unit: 'יח׳', lowThreshold: 0, max: stockQty, expiry: '',
        supplier: r.supplier, price: line.price, lastOrderQty: line.qty, lastOrderDate: r.date,
      }];
    }
    rows.push({
      id: `${r.id}-o${k + 1}`, date: r.date, invoice: r.invoice, supplier: r.supplier, name: line.name,
      qty: line.qty, price: line.price, total: line.total ?? round2(line.qty * line.price), received: true,
    });
  });
  const have = new Set(state.orders.map((o) => o.id));
  return { items, orders: [...state.orders, ...rows.filter((o) => !have.has(o.id))], applied: [...state.applied, r.id] };
}


// One-off corrections of earlier matches. Same rules as receipts: once per saved inventory, id recorded in `applied`.
const SALT = 'מלח שולחן 1 ק"ג (12 יח\')';
const COARSE = 'מלח עבה 1 ק"ג (12 במארז)';

// Coarse salt was received into the table-salt item (as an alias); split it into its own item.
function splitCoarseSalt(state) {
  const salt = state.items.find((i) => normName(i.name) === normName(SALT));
  const hasAlias = salt && (salt.aliases || []).some((a) => normName(a) === normName(COARSE));
  const alreadySeparate = state.items.some((i) => normName(i.name) === normName(COARSE));
  if (!hasAlias || alreadySeparate) return state;
  const delivered = state.orders.filter((o) => normName(o.name) === normName(COARSE));
  const moved = round2(delivered.reduce((sum, o) => sum + o.qty, 0)) || 12;
  const price = delivered.length ? delivered[delivered.length - 1].price : 1.5;
  const lastSalt = state.orders.filter((o) => normName(o.name) === normName(SALT)).sort((a, b) => a.date.localeCompare(b.date)).pop();
  const items = state.items.map((i) => (i !== salt ? i : {
    ...i,
    quantity: Math.max(0, round2((i.quantity ?? 0) - moved)),
    aliases: (i.aliases || []).filter((a) => normName(a) !== normName(COARSE)),
    ...(lastSalt ? { lastOrderQty: lastSalt.qty, lastOrderDate: lastSalt.date } : {}),
  }));
  items.push({
    id: 'fix-split-coarse-salt-1', name: COARSE, category: salt.category, quantity: moved, unit: salt.unit, lowThreshold: 0, max: moved, expiry: '',
    supplier: salt.supplier, price, lastOrderQty: moved, lastOrderDate: delivered.length ? delivered[delivered.length - 1].date : '2026-11-08',
  });
  return { ...state, items };
}

// "Chocolate powder" and "Chocolatino" are the same product: merge them into the item invoices are matched against.
function mergeChocolatePowder(state) {
  const keep = state.items.find((i) => normName(i.name).includes('שוקוצינו'));
  const drop = state.items.find((i) => i !== keep && normName(i.name).includes('אבקת שוקו'));
  if (!keep || !drop) return state;
  const sum = (a, b) => (a == null && b == null ? null : round2((a ?? 0) + (b ?? 0)));
  const merged = {
    ...keep,
    quantity: sum(keep.quantity, drop.quantity),
    lowThreshold: Math.max(keep.lowThreshold || 0, drop.lowThreshold || 0),
    max: Math.max(keep.max || 1, drop.max || 1, sum(keep.quantity, drop.quantity) ?? 0),
    aliases: [...new Set([...(keep.aliases || []), drop.name, ...(drop.aliases || [])])],
    supplier: keep.supplier || drop.supplier,
    price: keep.price ?? drop.price,
  };
  return { ...state, items: state.items.filter((i) => i !== drop).map((i) => (i === keep ? merged : i)) };
}

const FIXES = [{ id: 'fix-split-coarse-salt', run: splitCoarseSalt }, { id: 'fix-merge-chocolate-powder', run: mergeChocolatePowder }];

// state: { items, orders, applied } -> the same shape. Only inventories that descend from the original kitchen are touched.
export function runMigrations(state) {
  if (!isLegacyState(state.items)) return state;
  const received = [...RECEIPTS].sort((a, b) => a.date.localeCompare(b.date)).filter((r) => !state.applied.includes(r.id)).reduce(receive, state);
  return FIXES.filter((f) => !received.applied.includes(f.id)).reduce((st, f) => ({ ...f.run(st), applied: [...st.applied, f.id] }), received);
}
