import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const sources=JSON.parse(fs.readFileSync(new URL('../src/data/course-source.json',import.meta.url)));
test('imported course sections, testimonials and FAQs contain usable text',()=>{
 assert.equal(sources.length,34);
 for(const source of sources){
  assert.equal(new URL(source.url).hostname,'www.mamoun-mic.com');
  assert.ok(source.sections.length>=4,source.title);
  assert.ok(source.faq.length>=2,source.title);
  for(const section of source.sections) assert.ok(section.title&&section.paragraphs.every(p=>p.trim()));
  for(const faq of source.faq) assert.ok(faq.question.trim()&&faq.answer.trim());
  for(const review of source.testimonials) assert.ok(review.name.trim()&&review.quote.trim());
 }
});
test('course gallery videos are assigned to their matching courses',()=>{
 const expectedVideos=new Map([
  ['hair.MP4','أكاديمية الحلاقة النسائية الشاملة'],
  ['hair2.MP4','أكاديمية الحلاقة النسائية الشاملة'],
  ['light.mp4','دورة الإنارة العامة والتمديدات المنزلية'],
  ['auto.mp4','تقنيات السيارات الحديثة (الأوتوترونك)'],
  ['calc.mp4','دورة المحاسبة العملية ( الأمين والرشيد)'],
  ['autocad.mp4','دورة الاوتوكاد'],
  ['elec.mp4','دورة كهرباء السيارات'],
  ['cold.mp4','دورة التكييف والتبريد'],
  ['mecanic.mp4','دورة الميكانيك المتقدم'],
  ['plc3.mp4','دورة التحكم الصناعي والكهرباء الصناعية'],
 ]);
 for(const [video,title] of expectedVideos){
  const course=sources.find(source=>source.title===title);
  assert.ok(course,`Missing course: ${title}`);
  assert.ok(course.images.some(image=>image.src.endsWith(`/${video}`)),`${video} is not in ${title}`);
 }
});
test('all course gallery assets are local, nonempty media files',()=>{
 for(const source of sources) for(const image of source.images){
  assert.ok(image.src.startsWith('/images/course-gallery/'));
  const bytes=fs.readFileSync(new URL('../public'+image.src,import.meta.url));
  assert.ok(bytes.length>1000,image.src);
  const isImage=bytes[0]===0xff || bytes[0]===0x89 || bytes.subarray(0,4).toString()==='RIFF';
  const isVideo=/\.(mp4|webm)$/i.test(image.src) && (bytes.subarray(4,8).toString()==='ftyp' || (bytes[0]===0x1a && bytes[1]===0x45 && bytes[2]===0xdf && bytes[3]===0xa3));
  assert.ok(isImage || isVideo,image.src);
 }
});
