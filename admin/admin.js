/* Admin area shared data and behaviour - Midlands Sports Bar & Grill
   PAGE CONTRACT (every admin page):
   <body class="adm">
     <a class="adm-skip" href="#adm-main">Skip to content</a>
     <div class="adm-shell">
       <aside class="adm-side" id="adm-nav"></aside>
       <main class="adm-main" id="adm-main"> <header class="adm-head"><div><h1 class="adm-title">...</h1></div></header> ... </main>
     </div>
     <script src="admin.js"></script>
     <script> ADM.renderNav('index.html'); ... </script>
   Data: window.ADMIN_DATA. Helpers: window.ADM (see bottom of file).
   Today is fixed at ADMIN_DATA.today (2026-12-16). */
(function () {
  'use strict';

  var D = {};
  D.today = '2026-12-16';
  D.business = {
    name: 'Midlands Sports Bar & Grill',
    address: '3/4 Keys Industrial Estate, Bilston, WV14 7DW',
    phone: '01902 493 641',
    logo: '../source-website/assets/image-18.jpg',
    poolTables: 17, snookerTables: 12, dartsOches: 3,
    owner: 'Owner account'
  };

  D.pages = [
    { path: 'index.html', title: 'Dashboard', icon: 'dash' },
    { path: 'bookings.html', title: 'Table Bookings', icon: 'cal' },
    { path: 'revenue.html', title: 'Revenue', icon: 'chart' },
    { path: 'prices.html', title: 'Prices', icon: 'tag' },
    { path: 'members.html', title: 'Members', icon: 'users' }
  ];

  /* Prices exactly as listed on the website, grouped as on the website */
  D.priceGroups = ['Day Pass', 'Full Membership', "Members' Session Prices"];
  D.products = [
    { id: 'p-daypass', name: 'Day pass entry', group: 'Day Pass', unit: 'per entry', price: 1, cat: 'Day passes' },
    { id: 'p-hour', name: 'Pool hall table time', group: 'Day Pass', unit: 'per hour', price: 9.5, cat: 'Table time' },
    { id: 'p-full', name: 'Full membership', group: 'Full Membership', unit: 'per year', price: 24, cat: 'Memberships' },
    { id: 'p-snooker', name: 'Snooker hall add-on', group: 'Full Membership', unit: 'per year', price: 10, cat: 'Memberships' },
    { id: 's-day-2', name: 'Mon - Fri 11:00 - 16:00, 2 hrs', group: "Members' Session Prices", unit: 'per session', price: 12, cat: 'Table time' },
    { id: 's-day-3', name: 'Mon - Fri 11:00 - 16:00, 3 hrs', group: "Members' Session Prices", unit: 'per session', price: 16, cat: 'Table time' },
    { id: 's-eve-2', name: 'Evenings & weekends, 2 hrs', group: "Members' Session Prices", unit: 'per session', price: 16, cat: 'Table time' },
    { id: 's-eve-3', name: 'Evenings & weekends, 3 hrs', group: "Members' Session Prices", unit: 'per session', price: 22, cat: 'Table time' }
  ];

  /* Last 12 months. December 2026 is month to date (1 - 15 Dec). */
  D.months = [
    { key: '2026-01', label: 'Jan', long: 'January 2026' }, { key: '2026-02', label: 'Feb', long: 'February 2026' },
    { key: '2026-03', label: 'Mar', long: 'March 2026' }, { key: '2026-04', label: 'Apr', long: 'April 2026' },
    { key: '2026-05', label: 'May', long: 'May 2026' }, { key: '2026-06', label: 'Jun', long: 'June 2026' },
    { key: '2026-07', label: 'Jul', long: 'July 2026' }, { key: '2026-08', label: 'Aug', long: 'August 2026' },
    { key: '2026-09', label: 'Sep', long: 'September 2026' }, { key: '2026-10', label: 'Oct', long: 'October 2026' },
    { key: '2026-11', label: 'Nov', long: 'November 2026' }, { key: '2026-12', label: 'Dec', long: 'December 2026 (to 15 Dec)' }
  ];

  /* Units sold per month for each priced item (revenue = units x price) */
  D.units = {
    'p-daypass': [2140, 1980, 2210, 2050, 1890, 1760, 1700, 1820, 2080, 2360, 2540, 1420],
    'p-hour': [1180, 1090, 1210, 1120, 1010, 930, 890, 960, 1130, 1290, 1380, 770],
    'p-full': [96, 41, 38, 33, 29, 24, 22, 27, 52, 44, 39, 21],
    'p-snooker': [58, 22, 19, 17, 14, 12, 11, 13, 27, 23, 20, 11],
    's-day-2': [210, 196, 214, 202, 188, 171, 165, 176, 205, 226, 238, 128],
    's-day-3': [120, 112, 118, 109, 101, 92, 88, 90, 104, 113, 117, 61],
    's-eve-2': [410, 388, 426, 402, 371, 340, 329, 352, 418, 466, 498, 279],
    's-eve-3': [262, 247, 275, 263, 246, 228, 222, 239, 281, 318, 344, 196]
  };
  /* Till takings per month for the bar and the open kitchen */
  D.barRevenue = [31240, 28960, 32180, 30410, 29870, 36820, 35190, 29480, 30760, 33420, 35880, 20940];
  D.kitchenRevenue = [18420, 17180, 19060, 18240, 17630, 19880, 19240, 17310, 18570, 20460, 21930, 12780];
  /* Same months one year earlier, all categories (December 2025 figure is 1 - 15 Dec) */
  D.prevYearTotals = [76900, 71800, 78300, 74600, 70900, 69800, 67400, 68900, 75200, 81100, 85600, 49800];

  D.categories = ['Bar', 'Kitchen', 'Table time', 'Day passes', 'Memberships'];
  D.catColors = { 'Bar': '#ff8a1f', 'Kitchen': '#b48a61', 'Table time': '#2fa866', 'Day passes': '#f4f0ea', 'Memberships': '#6fb3d9' };

  /* Kitchen dish groups (as shown on the website food page), percentage of kitchen takings and covers year to date */
  D.kitchenMix = [
    { name: 'Mixed grill sizzlers', share: 24, orders: 5120, prevShare: 22 },
    { name: 'Curries', share: 19, orders: 5940, prevShare: 19 },
    { name: 'Lamb chops', share: 17, orders: 3860, prevShare: 15 },
    { name: 'Mixed starters', share: 13, orders: 4710, prevShare: 14 },
    { name: 'Burgers', share: 10, orders: 3980, prevShare: 11 },
    { name: 'Chips and sides', share: 9, orders: 8240, prevShare: 9 },
    { name: 'Pizza', share: 8, orders: 2630, prevShare: 10 }
  ];
  /* Percentage of weekly takings by day, year to date */
  D.dayOfWeekShare = [
    { day: 'Mon', share: 8 }, { day: 'Tue', share: 9 }, { day: 'Wed', share: 10 }, { day: 'Thu', share: 12 },
    { day: 'Fri', share: 22 }, { day: 'Sat', share: 25 }, { day: 'Sun', share: 14 }
  ];

  /* Daily takings, all categories, December to date. Sums to the December figure. */
  D.daily = [
    ['2026-12-01', 2410], ['2026-12-02', 2580], ['2026-12-03', 2940], ['2026-12-04', 4980], ['2026-12-05', 5870],
    ['2026-12-06', 4120], ['2026-12-07', 2190], ['2026-12-08', 2460], ['2026-12-09', 2710], ['2026-12-10', 3080],
    ['2026-12-11', 5240], ['2026-12-12', 6130], ['2026-12-13', 4310], ['2026-12-14', 2380], ['2026-12-15', 2957]
  ].map(function (r) { return { date: r[0], total: r[1] }; });
  D.lastWeekSamePoint = 4650; /* Mon 7 + Tue 8 Dec */

  /* Members register. type: F = Full, S = Full + Snooker */
  D.memberTotals = { active: 487, withSnooker: 259, dueIn30Days: 34, lapsedThisYear: 61 };
  D.members = [
    ['M-1042', 'Darren Holloway', 'S', '2019-03-14', '2027-03-14', 96, '07700 900112'],
    ['M-1187', 'Gurpreet Sandhu', 'S', '2020-09-02', '2027-09-02', 71, '07700 900245'],
    ['M-1653', 'Kyle Pemberton', 'F', '2023-01-21', '2027-01-21', 44, '07700 900318'],
    ['M-1320', 'Marcin Kowalczyk', 'S', '2021-11-08', '2027-11-08', 83, '07700 900427'],
    ['M-1718', 'Leanne Critchlow', 'F', '2023-06-17', '2027-06-17', 29, '07700 900533'],
    ['M-1466', 'Imran Qureshi', 'F', '2022-01-05', '2027-01-05', 58, '07700 900641'],
    ['M-1009', 'Tom Baddeley', 'S', '2018-12-28', '2026-12-28', 112, '07700 900756'],
    ['M-1251', 'Jaswinder Atwal', 'S', '2021-02-19', '2027-02-19', 77, '07700 900862'],
    ['M-1802', 'Sean Gallimore', 'F', '2024-01-12', '2027-01-12', 38, '07700 900974'],
    ['M-1095', 'Delroy Francis', 'S', '2019-10-30', '2027-10-30', 104, '07700 900183'],
    ['M-1134', 'Ashok Bhatt', 'S', '2020-01-09', '2027-01-09', 89, '07700 900296'],
    ['M-1877', 'Craig Tildesley', 'F', '2024-08-03', '2027-08-03', 51, '07700 900307'],
    ['M-1921', 'Natalie Oakes', 'F', '2025-04-26', '2027-04-26', 33, '07700 900419'],
    ['M-1376', 'Harjit Dhillon', 'S', '2021-12-20', '2026-12-20', 68, '07700 900524'],
    ['M-1061', 'Wayne Purcell', 'S', '2019-05-11', '2027-05-11', 121, '07700 900637'],
    ['M-1958', 'Reece Fellows', 'F', '2025-09-13', '2027-09-13', 27, '07700 900748'],
    ['M-1213', 'Sukhdev Mann', 'S', '2020-12-07', '2026-12-07', 62, '07700 900851'],
    ['M-1989', 'Callum Bradnock', 'F', '2025-12-30', '2026-12-30', 41, '07700 900965'],
    ['M-1745', 'Paula Whitehouse', 'F', '2023-07-22', '2027-07-22', 24, '07700 900176'],
    ['M-1402', 'Andrzej Nowicki', 'S', '2022-02-14', '2027-02-14', 79, '07700 900289'],
    ['M-1836', 'Lee Hartshorne', 'F', '2024-03-09', '2027-03-09', 47, '07700 900394'],
    ['M-1690', 'Mohammed Yasin', 'F', '2023-10-06', '2027-10-06', 55, '07700 900408'],
    ['M-2014', 'Stacey Grainger', 'F', '2026-05-16', '2027-05-16', 19, '07700 900515'],
    ['M-1558', 'Ravi Chauhan', 'S', '2022-11-25', '2026-11-25', 36, '07700 900629']
  ].map(function (r) {
    return { id: r[0], name: r[1], type: r[2] === 'S' ? 'Full + Snooker' : 'Full', snooker: r[2] === 'S',
      joined: r[3], renews: r[4], visitsYtd: r[5], phone: r[6], annualFee: r[2] === 'S' ? 34 : 24 };
  });
  D.members.forEach(function (m) {
    var days = dayDiff(D.today, m.renews);
    m.status = days < 0 ? 'Lapsed' : (days <= 30 ? 'Renewal due' : 'Active');
    m.daysToRenewal = days;
  });

  /* Table bookings: [date, start, area P/S, table, hours, players, member index, flag C=cancelled N=no-show] */
  var rawBookings = [
    ['2026-11-20', '19:00', 'P', 4, 2, 4, 2], ['2026-11-21', '20:00', 'S', 3, 3, 2, 0], ['2026-11-24', '13:00', 'S', 7, 2, 2, 10],
    ['2026-11-26', '18:30', 'P', 11, 3, 6, 5], ['2026-11-27', '19:30', 'P', 2, 2, 4, 15, 'N'], ['2026-11-28', '14:00', 'S', 1, 3, 2, 9],
    ['2026-11-29', '16:00', 'P', 9, 2, 3, 12],
    ['2026-12-01', '12:00', 'S', 5, 2, 2, 16], ['2026-12-02', '19:00', 'P', 6, 2, 4, 8], ['2026-12-03', '20:00', 'S', 2, 3, 2, 3],
    ['2026-12-04', '18:00', 'P', 1, 3, 6, 11], ['2026-12-04', '20:30', 'P', 14, 2, 4, 21], ['2026-12-05', '13:00', 'S', 8, 3, 2, 6],
    ['2026-12-05', '19:00', 'P', 3, 3, 5, 17], ['2026-12-06', '15:00', 'P', 10, 2, 4, 4], ['2026-12-07', '11:30', 'S', 4, 3, 2, 14],
    ['2026-12-08', '19:00', 'P', 7, 2, 2, 20, 'C'], ['2026-12-09', '14:00', 'P', 5, 2, 3, 18], ['2026-12-10', '19:30', 'S', 6, 2, 2, 7],
    ['2026-12-11', '19:00', 'P', 12, 3, 8, 22], ['2026-12-11', '20:00', 'S', 9, 3, 2, 13], ['2026-12-12', '12:00', 'P', 2, 2, 4, 2],
    ['2026-12-12', '18:00', 'S', 1, 3, 2, 1], ['2026-12-12', '20:00', 'P', 16, 3, 6, 5], ['2026-12-13', '14:00', 'S', 11, 2, 2, 19],
    ['2026-12-14', '13:00', 'P', 8, 2, 2, 12], ['2026-12-15', '19:00', 'S', 3, 2, 2, 23],
    ['2026-12-16', '12:30', 'S', 7, 2, 2, 10], ['2026-12-16', '18:30', 'P', 4, 3, 6, 15], ['2026-12-16', '20:00', 'P', 9, 2, 4, 8],
    ['2026-12-17', '19:00', 'S', 2, 3, 2, 0], ['2026-12-18', '17:30', 'P', 1, 3, 8, 11], ['2026-12-18', '19:00', 'P', 13, 3, 6, 21],
    ['2026-12-18', '20:00', 'S', 5, 2, 2, 9], ['2026-12-19', '13:00', 'P', 6, 2, 4, 17], ['2026-12-19', '19:00', 'S', 10, 3, 2, 16],
    ['2026-12-19', '19:30', 'P', 15, 3, 5, 4], ['2026-12-20', '15:00', 'P', 3, 2, 3, 22], ['2026-12-21', '12:00', 'S', 4, 2, 2, 14],
    ['2026-12-22', '19:00', 'P', 11, 3, 6, 20], ['2026-12-23', '18:00', 'P', 2, 3, 8, 5], ['2026-12-23', '20:00', 'S', 8, 3, 2, 3],
    ['2026-12-27', '14:00', 'P', 7, 2, 4, 18], ['2026-12-28', '13:00', 'S', 1, 3, 2, 6], ['2026-12-29', '19:30', 'P', 10, 2, 4, 2],
    ['2026-12-30', '19:00', 'S', 6, 2, 2, 13], ['2026-12-31', '18:00', 'P', 5, 3, 6, 12],
    ['2027-01-02', '14:00', 'P', 9, 2, 4, 15], ['2027-01-03', '15:00', 'S', 2, 3, 2, 7], ['2027-01-06', '12:00', 'S', 11, 2, 2, 19],
    ['2027-01-08', '19:00', 'P', 4, 3, 6, 8], ['2027-01-09', '19:00', 'S', 3, 3, 2, 1], ['2027-01-14', '19:30', 'P', 12, 2, 4, 21],
    ['2027-01-16', '18:00', 'P', 1, 3, 8, 17]
  ];
  var takenVia = ['Phone', 'At the bar', 'Phone', 'At the bar', 'Phone'];
  D.bookings = rawBookings.map(function (r, i) {
    var d = parseDate(r[0]);
    var dow = d.getDay();
    var hour = parseInt(r[1].slice(0, 2), 10);
    var offPeak = dow >= 1 && dow <= 5 && hour >= 11 && hour < 16;
    var productId = 's-' + (offPeak ? 'day' : 'eve') + '-' + r[4];
    var price = findProduct(productId).price;
    var m = D.members[r[6]];
    var status = r[7] === 'C' ? 'Cancelled' : (r[7] === 'N' ? 'No-show' : (r[0] < D.today ? 'Completed' : 'Confirmed'));
    var endH = hour + r[4];
    return {
      ref: 'TB-' + (2600 + i * 3 + 1),
      date: r[0], start: r[1], end: (endH < 10 ? '0' : '') + endH + r[1].slice(2),
      area: r[2] === 'P' ? 'Pool Hall' : 'Snooker Room', areaKey: r[2] === 'P' ? 'pool' : 'snooker',
      table: (r[2] === 'P' ? 'Pool table ' : 'Snooker table ') + r[3],
      hours: r[4], session: r[4] + ' hrs',
      rateBand: offPeak ? 'Mon - Fri 11:00 - 16:00' : 'Evenings & weekends',
      productId: productId, price: price, players: r[5],
      customer: m.name, memberId: m.id, membership: m.type, phone: m.phone,
      takenVia: takenVia[i % takenVia.length], status: status
    };
  });

  D.activity = [
    { when: '2026-12-16', time: '10:42', text: 'Table booking taken by phone', detail: 'Sean Gallimore - Pool table 9, 20:00, 2 hrs' },
    { when: '2026-12-16', time: '10:15', text: 'Membership renewed', detail: 'Sukhdev Mann - Full + Snooker, £34' },
    { when: '2026-12-15', time: '23:58', text: 'Till closed', detail: 'Tuesday takings £2,957' },
    { when: '2026-12-15', time: '19:06', text: 'Booking checked in', detail: 'Ravi Chauhan - Snooker table 3' },
    { when: '2026-12-15', time: '16:31', text: 'New full membership', detail: 'Member M-2071 - Full, £24' },
    { when: '2026-12-14', time: '18:20', text: 'Table booking taken at the bar', detail: 'Craig Tildesley - Pool table 1, Fri 18 Dec, 3 hrs' },
    { when: '2026-12-14', time: '12:04', text: 'Snooker hall add-on sold', detail: 'Member M-2068 - £10' },
    { when: '2026-12-08', time: '15:47', text: 'Booking cancelled', detail: 'Lee Hartshorne - Pool table 7, Tue 8 Dec' }
  ];

  /* ---------- helpers ---------- */
  function parseDate(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function isoDate(d) { var m = d.getMonth() + 1, x = d.getDate(); return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (x < 10 ? '0' : '') + x; }
  function dayDiff(a, b) { return Math.round((parseDate(b) - parseDate(a)) / 86400000); }
  function findProduct(id) { for (var i = 0; i < D.products.length; i++) { if (D.products[i].id === id) { return D.products[i]; } } return null; }
  var DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function group(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function money(n) { var neg = n < 0; n = Math.abs(n); var p = n.toFixed(2).split('.'); return (neg ? '-' : '') + '£' + group(p[0]) + '.' + p[1]; }
  function money0(n) { return (n < 0 ? '-' : '') + '£' + group(Math.round(Math.abs(n))); }
  function num(n) { return group(Math.round(n)); }
  function pct(n) { return (n > 0 ? '+' : '') + n.toFixed(1) + '%'; }
  function change(now, before) { return before ? (now - before) / before * 100 : 0; }
  function fmtDate(s) { var d = parseDate(s); return DOW[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); }
  function fmtShort(s) { var d = parseDate(s); return d.getDate() + ' ' + MON[d.getMonth()]; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function el(tag, attrs, kids) {
    var n = document.createElement(tag), k;
    if (attrs) { for (k in attrs) { if (attrs.hasOwnProperty(k)) {
      if (k === 'class') { n.className = attrs[k]; } else if (k === 'text') { n.textContent = attrs[k]; }
      else if (k === 'html') { n.innerHTML = attrs[k]; } else if (k.indexOf('on') === 0) { n.addEventListener(k.slice(2), attrs[k]); }
      else { n.setAttribute(k, attrs[k]); } } } }
    (kids || []).forEach(function (c) { if (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); } });
    return n;
  }

  var ICON_PATHS = {
    dash: '<rect x="3" y="3" width="8" height="10" rx="1"/><rect x="13" y="3" width="8" height="6" rx="1"/><rect x="13" y="11" width="8" height="10" rx="1"/><rect x="3" y="15" width="8" height="6" rx="1"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    chart: '<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3M20 16V6"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.500 2.400 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2.200.8 3.500 2.700 3.500 5.500"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    left: '<path d="M15 4l-8 8 8 8"/>',
    right: '<path d="M9 4l8 8-8 8"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
    pencil: '<path d="M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3"/>',
    check: '<path d="M4 12.500l5 5L20 6.500"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    close: '<path d="M5 5l14 14M19 5L5 19"/>'
  };
  function icon(name, size) {
    size = size || 18;
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICON_PATHS[name] || '') + '</svg>';
  }

  /* Percentage change markup with arrow */
  function delta(p) {
    var cls = p > 0.05 ? 'adm-delta-up' : (p < -0.05 ? 'adm-delta-down' : 'adm-delta-flat');
    var ic = p > 0.05 ? icon('up', 13) : (p < -0.05 ? icon('down', 13) : '');
    return '<span class="adm-delta ' + cls + '">' + ic + pct(p) + '</span>';
  }
  function badge(status) {
    var map = { 'Confirmed': 'ok', 'Active': 'ok', 'Completed': 'done', 'Cancelled': 'bad', 'No-show': 'bad', 'Lapsed': 'bad', 'Renewal due': 'warn', 'Pool Hall': 'pool', 'Snooker Room': 'snooker' };
    return '<span class="adm-badge adm-badge-' + (map[status] || 'done') + '">' + esc(status) + '</span>';
  }

  /* ---------- revenue maths (single source for every page) ---------- */
  function productRevenue(id, i) { return D.units[id][i] * findProduct(id).price; }
  function productYtd(id) { var t = 0; for (var i = 0; i < 12; i++) { t += productRevenue(id, i); } return t; }
  function productUnitsYtd(id) { return D.units[id].reduce(function (a, b) { return a + b; }, 0); }
  function catRevenue(cat, i) {
    if (cat === 'Bar') { return D.barRevenue[i]; }
    if (cat === 'Kitchen') { return D.kitchenRevenue[i]; }
    var t = 0;
    D.products.forEach(function (p) { if (p.cat === cat) { t += productRevenue(p.id, i); } });
    return t;
  }
  function catYtd(cat) { var t = 0; for (var i = 0; i < 12; i++) { t += catRevenue(cat, i); } return t; }
  function monthTotal(i) { var t = 0; D.categories.forEach(function (c) { t += catRevenue(c, i); }); return t; }
  function ytdTotal() { var t = 0; for (var i = 0; i < 12; i++) { t += monthTotal(i); } return t; }
  function prevYtdTotal() { return D.prevYearTotals.reduce(function (a, b) { return a + b; }, 0); }
  function monthToDate() { return monthTotal(11); }
  function weekToDate() { var t = 0; D.daily.forEach(function (d) { if (d.date >= '2026-12-14') { t += d.total; } }); return t; }
  /* Split kitchen takings year to date across dish groups; last row takes the remainder so it sums exactly */
  function kitchenSplit() {
    var total = catYtd('Kitchen'), used = 0;
    return D.kitchenMix.map(function (k, i) {
      var v = i === D.kitchenMix.length - 1 ? total - used : Math.round(total * k.share / 100);
      used += v;
      return { name: k.name, share: k.share, prevShare: k.prevShare, orders: k.orders, revenue: v };
    });
  }
  function bookingsOn(date) { return D.bookings.filter(function (b) { return b.date === date; }); }

  /* ---------- navigation ---------- */
  function renderNav(current) {
    var host = document.getElementById('adm-nav');
    if (!host) { return; }
    var links = D.pages.map(function (p) {
      return '<li><a class="adm-nav-link" href="' + p.path + '"' + (p.path === current ? ' aria-current="page"' : '') + '>' + icon(p.icon) + '<span>' + esc(p.title) + '</span></a></li>';
    }).join('');
    host.innerHTML =
      '<a class="adm-brand" href="index.html" aria-label="' + esc(D.business.name) + ' admin dashboard">' +
      '<img src="' + D.business.logo + '" alt="' + esc(D.business.name) + '" width="911" height="260">' +
      '<span class="adm-brand-tag">Back office</span></a>' +
      '<nav aria-label="Admin"><ul class="adm-nav">' + links + '</ul></nav>' +
      '<div class="adm-side-foot"><p class="adm-user"><strong>' + esc(D.business.owner) + '</strong>' + fmtDate(D.today) + '</p>' +
      '<a class="adm-btn adm-btn-ghost adm-btn-sm" href="../index.html">' + icon('ext', 15) + 'View website</a></div>';
  }

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg) {
    var t = document.getElementById('adm-toast');
    if (!t) {
      t = el('div', { id: 'adm-toast', 'class': 'adm-toast', role: 'status', 'aria-live': 'polite' });
      document.body.appendChild(t);
    }
    t.innerHTML = icon('check') + '<span>' + esc(msg) + '</span>';
    t.classList.add('adm-toast-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { t.classList.remove('adm-toast-on'); }, 3200);
  }

  /* ---------- charts (inline SVG) ---------- */
  function niceMax(v) { var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)); var n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p; }
  function shortMoney(v) { return v >= 1000 ? '£' + (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + 'k' : '£' + v; }
  /* opts: { labels:[], series:[{name,color,values:[]}], title:'', money:true, showTotals:true } - stacked when more than one series */
  function barChart(host, opts) {
    if (typeof host === 'string') { host = document.getElementById(host); }
    if (!host) { return; }
    var W = 720, H = 300, L = 52, R = 10, T = 22, B = 30;
    var n = opts.labels.length, totals = [], i, max = 0;
    for (i = 0; i < n; i++) { var t = 0; opts.series.forEach(function (s) { t += s.values[i]; }); totals.push(t); if (t > max) { max = t; } }
    max = niceMax(max || 1);
    var fmt = opts.money === false ? num : shortMoney;
    var full = opts.money === false ? num : money0;
    var pw = W - L - R, ph = H - T - B, slot = pw / n, bw = Math.min(46, slot * 0.66);
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opts.title || 'Chart') + '">';
    for (i = 0; i <= 4; i++) {
      var gy = T + ph - ph * i / 4;
      s += '<line class="adm-chart-grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + gy + '" y2="' + gy + '"/>';
      s += '<text class="adm-chart-axis" x="' + (L - 8) + '" y="' + (gy + 4) + '" text-anchor="end">' + fmt(max * i / 4) + '</text>';
    }
    for (i = 0; i < n; i++) {
      var x = L + slot * i + (slot - bw) / 2, y = T + ph;
      opts.series.forEach(function (se) {
        var h = ph * se.values[i] / max; y -= h;
        s += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(h, 0).toFixed(1) + '" fill="' + se.color + '"><title>' + esc(opts.labels[i] + ' ' + se.name + ': ' + full(se.values[i])) + '</title></rect>';
      });
      if (opts.showTotals !== false) { s += '<text class="adm-chart-val" x="' + (x + bw / 2).toFixed(1) + '" y="' + (y - 5).toFixed(1) + '" text-anchor="middle">' + fmt(totals[i]) + '</text>'; }
      s += '<text class="adm-chart-axis" x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 9) + '" text-anchor="middle">' + esc(opts.labels[i]) + '</text>';
    }
    s += '</svg>';
    if (opts.series.length > 1) {
      s += '<ul class="adm-legend">' + opts.series.map(function (se) { return '<li class="adm-legend-item"><span class="adm-swatch" style="background:' + se.color + '"></span>' + esc(se.name) + '</li>'; }).join('') + '</ul>';
    }
    host.classList.add('adm-chart');
    host.innerHTML = s;
  }
  /* Small inline trend line, returns an SVG string */
  function sparkline(values, color) {
    var w = 96, h = 26, max = Math.max.apply(null, values), min = Math.min.apply(null, values), span = (max - min) || 1;
    var pts = values.map(function (v, i) { return (2 + i * (w - 4) / (values.length - 1)).toFixed(1) + ',' + (h - 3 - (v - min) / span * (h - 6)).toFixed(1); }).join(' ');
    return '<svg class="adm-spark" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true" focusable="false"><polyline points="' + pts + '" fill="none" stroke="' + (color || '#ff8a1f') + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  }
  function meter(share, color) {
    return '<span class="adm-meter"><span class="adm-meter-fill" style="width:' + Math.max(0, Math.min(100, share)).toFixed(1) + '%' + (color ? ';background:' + color : '') + '"></span></span>';
  }

  /* ---------- month calendar ----------
     opts: { bookings: [], year, month (0-11), onSelect: function (isoDate, bookingsThatDay) } */
  function renderCalendar(host, opts) {
    if (typeof host === 'string') { host = document.getElementById(host); }
    if (!host) { return; }
    var t = parseDate(D.today);
    var state = { y: opts.year != null ? opts.year : t.getFullYear(), m: opts.month != null ? opts.month : t.getMonth(), sel: opts.selected || D.today };
    var list = opts.bookings || D.bookings;
    function draw() {
      host.innerHTML = '';
      var bar = el('div', { 'class': 'adm-cal-bar' }, [
        el('h2', { 'class': 'adm-cal-month', 'aria-live': 'polite', text: MONL[state.m] + ' ' + state.y }),
        el('div', { 'class': 'adm-cal-nav' }, [
          el('button', { type: 'button', 'class': 'adm-btn adm-btn-ghost adm-btn-icon', 'aria-label': 'Previous month', html: icon('left'), onclick: function () { step(-1); } }),
          el('button', { type: 'button', 'class': 'adm-btn adm-btn-quiet adm-btn-sm', text: 'Today', onclick: function () { state.y = t.getFullYear(); state.m = t.getMonth(); state.sel = D.today; draw(); pick(D.today); } }),
          el('button', { type: 'button', 'class': 'adm-btn adm-btn-ghost adm-btn-icon', 'aria-label': 'Next month', html: icon('right'), onclick: function () { step(1); } })
        ])
      ]);
      var grid = el('div', { 'class': 'adm-cal-grid' });
      ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach(function (d) { grid.appendChild(el('div', { 'class': 'adm-cal-dow', text: d })); });
      var first = new Date(state.y, state.m, 1);
      var lead = (first.getDay() + 6) % 7;
      var start = new Date(state.y, state.m, 1 - lead);
      var daysIn = new Date(state.y, state.m + 1, 0).getDate();
      var cells = Math.ceil((lead + daysIn) / 7) * 7;
      for (var i = 0; i < cells; i++) {
        (function (d) {
          var iso = isoDate(d), day = list.filter(function (b) { return b.date === iso; });
          day.sort(function (a, b) { return a.start < b.start ? -1 : 1; });
          var cls = 'adm-cal-day' + (d.getMonth() !== state.m ? ' adm-cal-out' : '') + (iso === D.today ? ' adm-cal-today' : '');
          var btn = el('button', { type: 'button', 'class': cls, 'data-adm-date': iso, 'aria-pressed': iso === state.sel ? 'true' : 'false',
            'aria-label': fmtDate(iso) + ', ' + day.length + (day.length === 1 ? ' booking' : ' bookings'),
            onclick: function () { state.sel = iso; pick(iso); mark(); } });
          btn.appendChild(el('span', { 'class': 'adm-cal-date', text: String(d.getDate()) }));
          if (day.length) { btn.appendChild(el('span', { 'class': 'adm-cal-count', text: String(day.length) })); }
          day.slice(0, 3).forEach(function (b) {
            var off = b.status === 'Cancelled' || b.status === 'No-show';
            btn.appendChild(el('span', { 'class': 'adm-cal-evt' + (b.areaKey === 'snooker' ? ' adm-cal-evt-snooker' : '') + (off ? ' adm-cal-evt-off' : ''), text: b.start + ' ' + (b.areaKey === 'snooker' ? 'Snooker ' : 'Pool ') + b.table.replace(/\D+/g, '') }));
          });
          if (day.length > 3) { btn.appendChild(el('span', { 'class': 'adm-cal-more', text: '+' + (day.length - 3) + ' more' })); }
          grid.appendChild(btn);
        })(new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
      }
      host.appendChild(bar); host.appendChild(grid);
    }
    function mark() { Array.prototype.forEach.call(host.querySelectorAll('.adm-cal-day'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-adm-date') === state.sel ? 'true' : 'false'); }); }
    function pick(iso) { if (opts.onSelect) { opts.onSelect(iso, list.filter(function (b) { return b.date === iso; })); } }
    function step(n) { var d = new Date(state.y, state.m + n, 1); state.y = d.getFullYear(); state.m = d.getMonth(); draw(); if (opts.onMonth) { opts.onMonth(state.y, state.m); } }
    draw(); pick(state.sel);
    return { goTo: function (iso) { var d = parseDate(iso); state.y = d.getFullYear(); state.m = d.getMonth(); state.sel = iso; draw(); pick(iso); } };
  }

  /* ---------- shared price / service manager with Add panel ----------
     ADM.priceManager(host, { addLabel: 'Add price', itemWord: 'price', groups: [...], items: [...] })
     Renders toolbar (Add, Save changes, Reset), an inline add panel, and one card per group with
     editable name and price inputs plus Edit and Remove controls per row. Nothing is sent anywhere. */
  function priceManager(host, opts) {
    if (typeof host === 'string') { host = document.getElementById(host); }
    if (!host) { return; }
    opts = opts || {};
    var groups = (opts.groups || D.priceGroups).slice();
    var source = opts.items || D.products;
    var addLabel = opts.addLabel || 'Add price';
    var word = opts.itemWord || 'price';
    var seq = 0, items = [];
    function clone() { items = source.map(function (p) { return { key: 'adm-row-' + (++seq), name: p.name, group: p.group, unit: p.unit, price: p.price }; }); }
    clone();

    var status = el('span', { 'class': 'adm-save-status', role: 'status', 'aria-live': 'polite', text: 'All prices match the website' });
    var addBtn = el('button', { type: 'button', 'class': 'adm-btn', 'aria-expanded': 'false', html: icon('plus', 15) + '<span>' + esc(addLabel) + '</span>' });
    var saveBtn = el('button', { type: 'button', 'class': 'adm-btn', text: 'Save changes' });
    var resetBtn = el('button', { type: 'button', 'class': 'adm-btn adm-btn-quiet', text: 'Reset' });
    var toolbar = el('div', { 'class': 'adm-toolbar' }, [addBtn, el('div', { 'class': 'adm-toolbar-end' }, [status, resetBtn, saveBtn])]);

    /* add panel */
    var fName = el('input', { 'class': 'adm-input', id: 'adm-add-name', type: 'text', autocomplete: 'off', maxlength: '60' });
    var fGroup = el('select', { 'class': 'adm-select', id: 'adm-add-group' }, groups.map(function (g) { return el('option', { value: g, text: g }); }));
    var fPrice = el('input', { 'class': 'adm-input', id: 'adm-add-price', type: 'number', min: '0', step: '0.01', inputmode: 'decimal' });
    var fUnit = el('select', { 'class': 'adm-select', id: 'adm-add-unit' }, ['per session', 'per hour', 'per entry', 'per year', 'per month'].map(function (u) { return el('option', { value: u, text: u }); }));
    var err = el('p', { 'class': 'adm-error', role: 'alert' });
    function field(label, input, money) {
      var inner = money ? el('div', { 'class': 'adm-money' }, [el('span', { 'class': 'adm-money-sign', 'aria-hidden': 'true', text: '£' }), input]) : input;
      return el('div', { 'class': 'adm-field' }, [el('label', { 'class': 'adm-label', 'for': input.id, text: label }), inner]);
    }
    var panel = el('form', { 'class': 'adm-panel adm-hidden', novalidate: '', 'aria-label': addLabel }, [
      el('h2', { 'class': 'adm-h2', text: addLabel }),
      el('div', { 'class': 'adm-form-grid' }, [field('Name', fName), field('Group', fGroup), field('Price', fPrice, true), field('Charged', fUnit)]),
      err,
      el('div', { 'class': 'adm-form-actions' }, [
        el('button', { type: 'submit', 'class': 'adm-btn', text: 'Save ' + word }),
        el('button', { type: 'button', 'class': 'adm-btn adm-btn-quiet', text: 'Cancel', onclick: function () { openPanel(false); } })
      ])
    ]);
    function openPanel(on) {
      panel.classList.toggle('adm-hidden', !on);
      addBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
      err.textContent = ''; fName.classList.remove('adm-input-bad'); fPrice.classList.remove('adm-input-bad');
      if (on) { fName.focus(); } else { panel.reset(); }
    }
    addBtn.addEventListener('click', function () { openPanel(panel.classList.contains('adm-hidden')); });
    panel.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = fName.value.trim(), price = parseFloat(fPrice.value);
      var badName = !name, badPrice = isNaN(price) || price < 0 || fPrice.value === '';
      fName.classList.toggle('adm-input-bad', badName); fPrice.classList.toggle('adm-input-bad', badPrice);
      if (badName || badPrice) { err.textContent = badName && badPrice ? 'Enter a name and a price.' : (badName ? 'Enter a name.' : 'Enter a price of £0.00 or more.'); (badName ? fName : fPrice).focus(); return; }
      var item = { key: 'adm-row-' + (++seq), name: name, group: fGroup.value, unit: fUnit.value, price: price, added: true };
      items.push(item);
      openPanel(false); draw();
      status.textContent = 'Unsaved changes';
      toast(name + ' added to ' + item.group);
      var row = document.getElementById(item.key);
      if (row) { var inp = row.querySelector('input'); if (inp) { inp.focus(); } }
    });

    var listHost = el('div', { 'class': 'adm-grid' });
    function draw() {
      listHost.innerHTML = '';
      groups.forEach(function (g) {
        var rows = items.filter(function (it) { return it.group === g; });
        var tbody = el('tbody');
        rows.forEach(function (it) {
          var nameIn = el('input', { 'class': 'adm-input', type: 'text', value: it.name, 'aria-label': 'Name for ' + it.name, maxlength: '60' });
          nameIn.addEventListener('input', function () { it.name = nameIn.value; status.textContent = 'Unsaved changes'; });
          var priceIn = el('input', { 'class': 'adm-input', type: 'number', min: '0', step: '0.01', inputmode: 'decimal', value: it.price.toFixed(2), 'aria-label': 'Price for ' + it.name });
          priceIn.addEventListener('input', function () { status.textContent = 'Unsaved changes'; priceIn.classList.remove('adm-input-bad'); });
          it.priceInput = priceIn; it.nameInput = nameIn;
          tbody.appendChild(el('tr', { id: it.key }, [
            el('td', null, [nameIn]),
            el('td', { 'class': 'adm-muted', text: it.unit }),
            el('td', null, [el('div', { 'class': 'adm-money' }, [el('span', { 'class': 'adm-money-sign', 'aria-hidden': 'true', text: '£' }), priceIn])]),
            el('td', null, [el('div', { 'class': 'adm-row-actions' }, [
              el('button', { type: 'button', 'class': 'adm-btn adm-btn-ghost adm-btn-sm', 'aria-label': 'Edit ' + it.name, html: icon('pencil', 14) + '<span>Edit</span>', onclick: function () { nameIn.focus(); nameIn.select(); } }),
              el('button', { type: 'button', 'class': 'adm-btn adm-btn-danger adm-btn-sm', 'aria-label': 'Remove ' + it.name, html: icon('trash', 14) + '<span>Remove</span>', onclick: function () {
                items = items.filter(function (x) { return x !== it; }); draw(); status.textContent = 'Unsaved changes'; toast(it.name + ' removed');
              } })
            ])])
          ]));
        });
        if (!rows.length) { tbody.appendChild(el('tr', null, [el('td', { colspan: '4', 'class': 'adm-empty', text: 'Nothing listed in this group' })])); }
        listHost.appendChild(el('section', { 'class': 'adm-card' }, [
          el('div', { 'class': 'adm-card-head' }, [el('h2', { 'class': 'adm-h2', text: g }), el('span', { 'class': 'adm-muted', text: rows.length + (rows.length === 1 ? ' item' : ' items') })]),
          el('div', { 'class': 'adm-table-wrap' }, [el('table', { 'class': 'adm-table' }, [
            el('thead', null, [el('tr', null, [el('th', { scope: 'col', text: 'Name' }), el('th', { scope: 'col', text: 'Charged' }), el('th', { scope: 'col', text: 'Website price' }), el('th', { scope: 'col', html: '<span class="adm-sr">Actions</span>' })])]),
            tbody
          ])])
        ]));
      });
    }
    saveBtn.addEventListener('click', function () {
      var bad = null;
      items.forEach(function (it) {
        var v = parseFloat(it.priceInput.value), nm = it.nameInput.value.trim();
        var isBad = isNaN(v) || v < 0 || it.priceInput.value === '';
        it.priceInput.classList.toggle('adm-input-bad', isBad);
        it.nameInput.classList.toggle('adm-input-bad', !nm);
        if ((isBad || !nm) && !bad) { bad = isBad ? it.priceInput : it.nameInput; }
        if (!isBad) { it.price = v; it.priceInput.value = v.toFixed(2); }
      });
      if (bad) { status.textContent = 'Check the highlighted fields'; bad.focus(); return; }
      var now = new Date(), hh = now.getHours(), mm = now.getMinutes();
      status.textContent = 'Saved at ' + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
      toast('Changes saved - ' + items.length + ' prices');
    });
    resetBtn.addEventListener('click', function () { clone(); draw(); openPanel(false); status.textContent = 'All prices match the website'; toast('Prices reset to the website prices'); });

    host.innerHTML = '';
    host.appendChild(toolbar); host.appendChild(panel); host.appendChild(listHost);
    draw();
    return { getItems: function () { return items; } };
  }

  window.ADMIN_DATA = D;
  window.ADM = {
    data: D, el: el, esc: esc, icon: icon,
    money: money, money0: money0, num: num, pct: pct, change: change, delta: delta, badge: badge,
    parseDate: parseDate, isoDate: isoDate, dayDiff: dayDiff, fmtDate: fmtDate, fmtShort: fmtShort,
    monthNames: MONL, monthShort: MON,
    findProduct: findProduct, productRevenue: productRevenue, productYtd: productYtd, productUnitsYtd: productUnitsYtd,
    catRevenue: catRevenue, catYtd: catYtd, monthTotal: monthTotal, ytdTotal: ytdTotal, prevYtdTotal: prevYtdTotal,
    monthToDate: monthToDate, weekToDate: weekToDate, kitchenSplit: kitchenSplit, bookingsOn: bookingsOn,
    renderNav: renderNav, toast: toast, barChart: barChart, sparkline: sparkline, meter: meter,
    renderCalendar: renderCalendar, priceManager: priceManager
  };
})();
