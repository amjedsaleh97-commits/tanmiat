import { originalPages } from './original';
import type { Locale } from './content';

export const serviceGroups = [
 {slug:'environment',ar:['1020','1029','1033'],en:['4750','4765','4776'],points:[0,6,8,9,14,17,18]},
 {slug:'measurements',ar:['1027','1035','1025','1018','1037'],en:['4763','4773','4759','4730','4780'],points:[11]},
 {slug:'archaeology',ar:[],en:[],points:[1,2]},
 {slug:'water',ar:['3933','3901','3860'],en:['5261'],points:[16]},
 {slug:'waste',ar:['3808','3781'],en:[],points:[3,4,7,10,12,13,15,19,20]},
 {slug:'safety-training',ar:['1016','1023'],en:['4714','4757'],points:[5,21]}
] as const;

export function published(locale: Locale, group: string) {
  return originalPages.filter(page=>page.locale===locale&&page.group===group&&page.blocks.length>0&&page.id!=='4514');
}
export const industryGroups = [
 {slug:'oil-and-gas',ar:'1061',en:'4797'},
 {slug:'mining',ar:'1059',en:'4801'},
 {slug:'manufacturing',ar:'1057',en:'4804'},
 {slug:'chemicals',ar:'1055',en:'4807'},
 {slug:'environment',ar:'1047',en:'4518'},
 {slug:'agriculture-and-food',ar:'1043',en:'4785'}
] as const;

