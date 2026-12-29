import { MAJOR_MAP } from '../data/majors';
import type { MajorId } from '../types/academic';

export interface ParsedRoute {
  majorId: MajorId | null;
  compId: string | null;
  section: string | null;
}

/**
 * 解析支持精准深度链接的 Hash 路由：
 * - `#/` -> 首页广场
 * - `#/major/textile` -> 纺织工程独立主页
 * - `#/major/textile?comp=tex-zhiguang` -> 进入纺织主页并自动滑出“纺织之光”详情抽屉
 * - `#/?comp=gen-cniic` -> 首页并自动滑出“国创赛”详情抽屉
 * - `#/major/cs?section=journals` -> 进入软件主页并定位到免版面费期刊区
 */
export function parseRouteHash(rawHash: string): ParsedRoute {
  const cleaned = (rawHash || '').replace(/^#/, '');
  const [pathPart, queryPart] = cleaned.split('?');

  let majorId: MajorId | null = null;
  const match = (pathPart || '').match(/^\/major\/([a-z_]+)/i);
  if (match && MAJOR_MAP[match[1]]) {
    majorId = match[1] as MajorId;
  }

  const params = new URLSearchParams(queryPart || '');
  const compId = params.get('comp') || null;
  const section = params.get('section') || null;

  return { majorId, compId, section };
}

export function buildRouteHash(route: {
  majorId: MajorId | null;
  compId?: string | null;
  section?: string | null;
}): string {
  const basePath = route.majorId ? `#/major/${route.majorId}` : '#/';
  const params = new URLSearchParams();
  if (route.compId) params.set('comp', route.compId);
  if (route.section) params.set('section', route.section);
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}
