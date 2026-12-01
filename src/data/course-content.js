import sources from './course-source.json';

// Parent-program matches are explicitly labelled in the UI; they do not replace
// the existing module syllabus, hours, or course-specific description.
export const courseSourceMap = {
 'autotronics':[33], 'basic-electronics':[17], 'charger-cooker-inverter-repair':[18],
 'plc-programming':[20], 'phone-maintenance':[19,true], 'advanced-phone-repair':[19,true],
 'electrical-wiring':[21], 'industrial-automation':[22], 'air-conditioning':[14],
 'auto-mechanics':[11], 'auto-electrical':[12], 'advanced-auto-mechanics':[13],
 'photography':[16], 'mens-barbering':[32], 'advanced-mens-barbering':[32,true],
 'theoretical-accounting':[1], 'practical-accounting':[2], 'graphic-design':[3],
 'motion-graphic-design':[4,true], 'womens-hair-styling':[25],
 'hair-color-techniques':[26,true], 'professional-chignon':[26,true],
 'comprehensive-beauty':[27], 'nail-gel':[28,true], 'skin-care':[28,true],
 'specialized-makeup':[28,true], 'lash-extensions':[28,true],
 'womens-tailoring':[29,true], 'evening-bridal-tailoring':[30],
 'moulage':[31,true], 'haute-couture':[31,true], 'fashion-illustration':[31,true],
 'mens-tailoring':[29,true], 'childrens-tailoring':[29,true],
 'fashion-sewing':[29,true], 'sewing-stitching':[31,true],
 'administrative-leadership':[23], 'human-resources':[24],
 'icdl':[0], 'ccna-network-administration':[7,true], 'html-css-javascript':[5,true],
 'php-mysql':[5,true], 'laravel':[5,true], 'flutter':[6], 'cybersecurity':[8],
 'windows-server':[7,true], 'autocad':[10], '3ds-max':[9,true],
};

export function getCourseContent(slug) {
 const match=courseSourceMap[slug];
 return match ? {...sources[match[0]], parentProgram: Boolean(match[1])} : null;
}
