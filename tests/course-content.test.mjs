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
test('course gallery photos are assigned to their matching courses',()=>{
 const expectedImages=new Map([
  ['دورة قيادة الحاسب الآلي ( ICDL)',['icdl1.jpg','icdl2.jpg']],
  ['دورة مبادئ المحاسبة',['محاسبة .jpg','محاسبة1.jpg','محاسبة2.jpg']],
  ['دورة المحاسبة العملية ( الأمين والرشيد)',['محاسبة .jpg','محاسبة1.jpg','محاسبة2.jpg']],
  ['دورة الاوتوكاد',['autocad1.jpg','autocad2.jpg']],
  ['دورة ميكانيك السيارات',['ميكانيك.jpg','ميكانيك1.jpg','ميكانيك2.jpg']],
  ['دورة كهرباء السيارات',['كهربا.jpg','كهربا1.jpg','كهربا2.jpg','كهربا3.jpg','كهربا4.jpg']],
  ['دورة الميكانيك المتقدم',['ميكانيك.jpg','ميكانيك1.jpg','ميكانيك2.jpg']],
  ['دورة التحكم المنطقي المبرمج',['plc1.jpg','plc2.jpg']],
  ['دورة صيانة الأجهزة الالكترونية الشاملة',['invertre.jpeg','طباخ1.jpg','طباخ2.jpg']],
  ['دورة الالكترونيات الأساسية',['الكترون.jpg','الكترون2.jpg']],
  ['أكاديمية الحلاقة النسائية الشاملة',['hair3.jpeg']],
  ['برامج الحلاقة النسائية الاحترافية',['hair3.jpeg']],
  ['أكاديمية التجميل الشاملة',['beauty.jpeg','مكياج.jpg']],
  ['برامج التجميل الاحترافية',['beauty.jpeg','nail.jpeg','skin.jpeg','skin2.jpeg','مكياج.jpg','مكياج1.jpg']],
  ['دورات سحب القالب',['خياطة.jpg','خياطة1.jpg','خياطة2.jpg','خياطة3.jpg','خياطة4.jpg']],
  ['دورة تصميم أزياء ( سهرة وعرايسي)',['خياطة.jpg','خياطة1.jpg','خياطة2.jpg','خياطة3.jpg','خياطة4.jpg']],
  ['دورات تصميم الأزياء التخصصية',['خياطة.jpg','خياطة1.jpg','خياطة2.jpg','خياطة3.jpg','خياطة4.jpg']],
  ['دورة الحلاقة الرجالية',['رجالية.jpg','رجالية1.jpg','رجالية2.jpg','رجالية3.jpg','رجالية4.jpg']],
 ]);
 for(const [title,filenames] of expectedImages){
  const course=sources.find(source=>source.title===title);
  assert.ok(course,`Missing course: ${title}`);
  for(const filename of filenames){
   const image=course.images.find(item=>item.src.endsWith(`/${filename}`));
   assert.ok(image,`${filename} is not in ${title}`);
   assert.ok(fs.statSync(new URL('../public'+image.src,import.meta.url)).size>1000,image.src);
  }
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
