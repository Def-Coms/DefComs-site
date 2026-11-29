const monthsBg = ['януари','февруари','март','април','май','юни','юли','август','септември','октомври','ноември','декември'];
const monthsEn = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export const formatBg = (d: Date) => `${d.getUTCDate()} ${monthsBg[d.getUTCMonth()]} ${d.getUTCFullYear()} г.`;
export const formatEn = (d: Date) => `${monthsEn[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);