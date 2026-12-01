import { placeOnDay } from './calendar.ts';
import { matchCooked } from './match.ts';

const cooked = [
  { title: 'Bean stew', tags: ['warm', 'pot'] },
  { title: 'Rice bowl', tags: ['warm', 'bowl'] },
  { title: 'Green salad', tags: ['cold', 'leaf'] },
];

const titles = matchCooked(cooked, 'something warm');
const calendar = placeOnDay({ Monday: ['Green salad'] }, 'Tuesday', titles);

console.log(`matched: ${titles.join(', ')}`);
console.log(`Tuesday: ${calendar.Tuesday.join(', ')}`);
console.log(`Monday unchanged: ${calendar.Monday.join(', ')}`);
