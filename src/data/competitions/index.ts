import type { Competition } from '../../types/academic';
import { GENERAL_COMPETITIONS } from './general';
import { TEXTILE_COMPETITIONS } from './textile';
import { CS_COMPETITIONS } from './cs';
import { CHEM_MAT_COMPETITIONS } from './chem_mat';
import { AERO_COMPETITIONS } from './aero';
import { EE_ME_COMPETITIONS } from './ee_me';

/**
 * 插件化聚合入口：
 * 其他专业的同学只需在 src/data/competitions/ 下新增一个 <major>.ts 文件并在此处加入数组，
 * 即可无缝接入文源学术与竞赛导航主站！
 */
export const ALL_COMPETITIONS: Competition[] = [
  ...GENERAL_COMPETITIONS,
  ...TEXTILE_COMPETITIONS,
  ...CS_COMPETITIONS,
  ...CHEM_MAT_COMPETITIONS,
  ...AERO_COMPETITIONS,
  ...EE_ME_COMPETITIONS,
];
