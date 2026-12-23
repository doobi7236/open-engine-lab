export const SITE_TITLE = '오픈엔진 랩 (OpenEngine Lab)';
export const SITE_SHORT_TITLE = '오픈엔진 랩';
export const SITE_DESCRIPTION =
  '최신 AI 동향, 로컬 LLM 모델 구축·비교, OpenCode 같은 오픈소스 코딩 에이전트 실전 팁을 정리하는 기술 블로그입니다.';
export const SITE_URL = 'https://doobi7236.github.io/open-engine-lab/';
export const GITHUB_REPO_URL = 'https://github.com/doobi7236/open-engine-lab';

export type CategoryId = 'local-llm' | 'ai-agents' | 'ai-news';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  description: string;
  tags: string[];
}

export const CATEGORIES: Record<CategoryId, CategoryMeta> = {
  'local-llm': {
    id: 'local-llm',
    label: '로컬 LLM',
    description:
      'Qwen 등 최신 오픈웨이트 모델 출시 소식, 양자화 버전 비교, 로컬 구동 환경 및 VRAM/속도 최적화 팁',
    tags: ['local-llm', 'qwen', 'ollama', 'quantization', 'benchmark', 'gpu'],
  },
  'ai-agents': {
    id: 'ai-agents',
    label: 'AI 에이전트',
    description:
      'OpenCode 등 오픈소스 코딩 에이전트 업데이트, 프롬프트 전략, 워크플로우 자동화 실전 팁',
    tags: ['opencode', 'ai-agent', 'coding-agent', 'automation', 'workflow', 'mcp'],
  },
  'ai-news': {
    id: 'ai-news',
    label: 'AI 소식',
    description: '주요 AI 모델 업데이트 및 오픈소스 릴리즈 노트 핵심 요약',
    tags: ['ai-news', 'release-note', 'opensource', 'tutorial', 'troubleshooting'],
  },
};

export const CATEGORY_LIST: CategoryMeta[] = Object.values(CATEGORIES);

export const RECOMMENDED_TAGS: string[] = [
  ...CATEGORIES['local-llm'].tags,
  ...CATEGORIES['ai-agents'].tags,
  ...CATEGORIES['ai-news'].tags,
];

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
