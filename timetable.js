// Fictional staff timetables, drawn Compass-calendar style on each staff profile.
// Each staff member: code, and their classes as [class code, description, room].
// Their week is filled deterministically from their name, so it never changes between visits.

const BELLS = [ // [label, start, end] in minutes after midnight
  ['1', 8 * 60 + 50, 9 * 60 + 45],
  ['2', 9 * 60 + 45, 10 * 60 + 40],
  ['Recess', 10 * 60 + 40, 11 * 60 + 5],
  ['3', 11 * 60 + 5, 12 * 60],
  ['4', 12 * 60, 12 * 60 + 55],
  ['Lunch', 12 * 60 + 55, 13 * 60 + 40],
  ['5', 13 * 60 + 40, 14 * 60 + 35],
  ['6', 14 * 60 + 35, 15 * 60 + 25],
];
const MEETING = [15 * 60 + 35, 16 * 60 + 30]; // Monday and Friday, after school
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const TT = {
  'Mavis FLOX': ['MFL', [['SS-SEN', 'Senior School Student Services', 'SS1'], ['11DATA', '11 Data Science Elective', 'L4'], ['YLM-SEN', 'Senior Year Level Meeting', 'SS1']], 3],
  'Greg TZIPOPOLOUS': ['GTA', [['ADMIN', 'Assistant Principal - Admin', 'ADM2'], ['12LEAD', '12 Leadership Program', 'ADM1']], 2],
  'Slant RIDER': ['SRI', [['SS-JUN', 'Junior School Student Services', 'SS2'], ['07EN3', '07 English', 'C4'], ['MGC7B', 'Mentor Group 7B', 'C4']], 3],
  'Len REDOUGH': ['LRE', [['ES-09E', 'Education Support - 09 Maths', 'M3'], ['ES-08A', 'Education Support - 08 Science', 'L2'], ['ES-07B', 'Education Support - 07 English', 'C4'], ['SWIM', 'Swim Squad', 'POOL']], 5],
  'Tim LOANIN': ['TLO', [['10ADVMA', '10 Advanced Maths', 'M4'], ['MM34A', 'Mathematical Methods 3&4', 'M2'], ['09MA2', '09 Maths', 'M4'], ['08MA1', '08 Maths', 'M5']], 4],
  'John SONG': ['JSO', [['SM34A', 'Specialist Maths 3&4', 'M1'], ['FM12', 'Foundation Maths 1&2', 'M1'], ['07MA2', '07 Maths', 'M6'], ['10MA3', '10 Maths', 'M1']], 4],
  'Mick NORLIN': ['MNO', [['10ADVEN', '10 Advanced English', 'C12'], ['EN34C1', 'English 3&4', 'C13'], ['09EN2', '09 English', 'C2'], ['LIT12', 'Literature 1&2', 'C13']], 4],
  'Craig MICHAELSON': ['CMI', [['08PE1', '08 Physical Education', 'GYM1'], ['PE34', 'Physical Education 3&4', 'GYM2'], ['09SPT', '09 Sports Science', 'OVAL'], ['10PE2', '10 Physical Education', 'GYM1']], 4],
  'Chairman HARRIOT': ['CHI', [['LS34', 'Legal Studies 3&4', 'H4'], ['10CIV', '10 Civics & Citizenship', 'H4'], ['UNION', 'AEU Sub-Branch Business', 'STAFF']], 3],
  'Alex ANTINIDIS': ['AAN', [['IT-HELP', 'IT Helpdesk', 'IT1'], ['IT-ROLL', 'Device Rollout', 'IT1'], ['T5-QUAR', 'T5 Quarantine Check', 'T5']], 5],
  'Neville FOTHERGILL': ['NFO', [['CH34', 'Chemistry 3&4', 'L1'], ['10SC1', '10 Sceince', 'L3'], ['08SC2', '08 Science', 'L1'], ['PH12', 'Physics 1&2', 'L5']], 4],
  'Shreya VENKAT': ['SVE', [['BI34', 'Biology 3&4', 'L2'], ['09SC3', '09 Science', 'L6'], ['07SC1', '07 Sciance', 'L2'], ['PSY12', 'Psychology 1&2', 'L4']], 4],
  'Juniper WILDE': ['JWI', [['VA34', 'Art Making & Exhibiting 3&4', 'A1'], ['09ART1', '09 Art', 'A2'], ['08CER', '08 Ceramics', 'A3'], ['10PRT', '10 Printmaking', 'A1']], 4],
  'Eleni PAPADAKIS': ['EPA', [['07GRK', '07 Ancient Greek', 'LA1'], ['08GRK', '08 Ancient Greek', 'LA1'], ['CL34', 'Classical Studies 3&4', 'LA1'], ['TEA', 'Wellbeing Check-in (Tea)', 'LA1']], 4],
  'Lin JHAO': ['LJH', [['07MAN', '07 Mandarin', 'LA2'], ['09MAN', '09 Mandarin', 'LA2'], ['CN34', 'Chinese 3&4', 'LA2'], ['10MAN', '10 Mandarin', 'LA2']], 4],
  'Rupert ASHCROFT': ['RAS', [['HI34', 'History: Revolutions 3&4', 'H2'], ['08HUM', '08 Humanities', 'H2'], ['10HIS', '10 History', 'H1'], ['STORY', 'Elective: “Let Me Tell You a Story”', 'H2']], 4],
  'Jane STOOEY': ['JST', [['09GS?', '09 General Studies (?)', 'TBC'], ['07GS?', '07 General Studies', 'C?'], ['??', 'Unknown Class', 'Photocopier Room']], 3],
};

// Small deterministic hash so each person gets the same week every time.
const ttHash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const hm = m => `${Math.floor(m / 60) > 12 ? Math.floor(m / 60) - 12 : Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

function ttWeek(name) {
  const [code, classes, load] = TT[name];
  const h = ttHash(name);
  const week = DAYS.map(() => []);
  DAYS.forEach((_, d) => {
    BELLS.forEach(([label, start, end], k) => {
      if (label === 'Recess' || label === 'Lunch') return;
      const r = ttHash(name + d + k);
      if (r % 6 >= load) return; // free period
      const [cc, desc, room] = classes[r % classes.length];
      week[d].push({ kind: 'class', start, end, text: `${hm(start)}: ${label} - ${cc} - (${desc}) - ${room} - ${code}` });
    });
  });
  // Two yard duties, at recess or lunch, on different days.
  const dutyDays = [h % 5, (h % 5 + 2 + (h >> 3) % 2) % 5];
  dutyDays.forEach((d, i) => {
    const [, start, end] = BELLS[(h >> (i + 4)) % 2 ? 2 : 5];
    week[d].push({ kind: 'duty', start, end, text: `${hm(start)}: Yard Duty - (Staff Duty) - ${code}` });
  });
  [0, 4].forEach(d => week[d].push({ kind: 'meet', start: MEETING[0], end: MEETING[1], text: `${hm(MEETING[0])}: Staff Meeting - (until 4:30) - LIB - ${code}` }));
  return week;
}

function ttHTML(name) {
  if (!TT[name]) return '';
  const top = 8 * 60 + 40, px = 1.1; // minutes from 8:40, 1.1px per minute
  const cols = ttWeek(name).map((items, d) => `
    <div class="tt-day"><div class="tt-head">${DAYS[d]}</div><div class="tt-body">
      ${items.map(it => `<div class="tt-ev tt-${it.kind}" style="top:${(it.start - top) * px + 2}px;height:${(it.end - it.start) * px - 6}px">${esc(it.text)}</div>`).join('')}
    </div></div>`).join('');
  return `<details class="tt" open><summary>Timetable</summary><div class="tt-grid">${cols}</div></details>`;
}
