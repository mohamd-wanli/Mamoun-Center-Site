import test from 'node:test';
import assert from 'node:assert/strict';
import { prioritizeCourses } from '../src/data/course-priority.js';

test('priority courses come first while remaining courses keep their order',()=>{
 const priority=[
  'advanced-phone-repair',
  'mens-barbering',
  'womens-hair-styling',
  'womens-tailoring',
  'administrative-leadership',
  'skin-care',
  'hair-color-techniques',
  'evening-bridal-tailoring',
  'advanced-auto-mechanics',
  'practical-accounting',
  'graphic-design',
  'icdl',
 ];
 const courses=[
  'other-first',
  ...priority.slice().reverse(),
  'other-second',
 ].map((slug)=>({slug}));

 assert.deepEqual(
  prioritizeCourses(courses).map((course)=>course.slug),
  [...priority,'other-first','other-second'],
 );
 assert.equal(courses[0].slug,'other-first');
});
