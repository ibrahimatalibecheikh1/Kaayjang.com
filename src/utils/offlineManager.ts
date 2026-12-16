import { loadCoursesForSelection, type CourseSubTabs } from '../data/courseLoader';

export interface OfflineProgress {
  active: boolean;
  scope: 'class' | 'all';
  completed: number;
  total: number;
  label: string;
}

export interface OfflineStorageState {
  classes: string[];
  allDownloaded: boolean;
  lastUpdated: string | null;
}

const OFFLINE_STORAGE_KEY = 'kaay_jang_offline_state_v1';

interface OfflineTask {
  subject: string;
  className: string;
  series: 'S' | 'L' | 'S1' | 'S2' | 'L1' | 'L2' | null;
  subTabs: CourseSubTabs;
  label: string;
}

const DEFAULT_SUBTABS: CourseSubTabs = {
  svt1ereTab: 'S2',
  svtTleTab: 'S',
  math1ereTab: 'S',
  mathTleTab: 'S',
  pcTleTab: 'S',
};

export const ALL_CLASS_NAMES = [
  '6ème',
  '5ème',
  '4ème',
  '3ème',
  'Seconde',
  'Première',
  'Terminale',
] as const;

export function getOfflineStorageState(): OfflineStorageState {
  try {
    const raw = localStorage.getItem(OFFLINE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        classes: Array.isArray(parsed.classes) ? parsed.classes : [],
        allDownloaded: Boolean(parsed.allDownloaded),
        lastUpdated: parsed.lastUpdated || null,
      };
    }
  } catch {
    // ignore storage errors
  }
  return { classes: [], allDownloaded: false, lastUpdated: null };
}

export function saveOfflineStorageState(state: OfflineStorageState): void {
  try {
    localStorage.setItem(OFFLINE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export function buildTasksForClass(className: string): OfflineTask[] {
  const tasks: OfflineTask[] = [];

  if (className === '6ème' || className === '5ème') {
    const subjects = ['SVT', 'Français', 'Éducation civique', 'Anglais', 'Histoire', 'Géographie', 'Mathématiques'];
    for (const subject of subjects) {
      tasks.push({
        subject,
        className,
        series: null,
        subTabs: DEFAULT_SUBTABS,
        label: `${className} · ${subject}`,
      });
    }
    return tasks;
  }

  if (className === '4ème' || className === '3ème') {
    const subjects = [
      'SVT',
      'Français',
      'Éducation civique',
      'Anglais',
      'Histoire',
      'Géographie',
      'Mathématiques',
      'Physique-Chimie',
      'Espagnol',
    ];
    for (const subject of subjects) {
      tasks.push({
        subject,
        className,
        series: null,
        subTabs: DEFAULT_SUBTABS,
        label: `${className} · ${subject}`,
      });
    }
    return tasks;
  }

  if (className === 'Seconde') {
    const baseSubjects = ['SVT', 'Français', 'Anglais', 'Histoire', 'Géographie', 'Mathématiques', 'Espagnol'];
    for (const subject of baseSubjects) {
      tasks.push({
        subject,
        className,
        series: 'S',
        subTabs: DEFAULT_SUBTABS,
        label: `Seconde · ${subject}`,
      });
    }
    tasks.push({
      subject: 'Physique-Chimie',
      className,
      series: 'S',
      subTabs: DEFAULT_SUBTABS,
      label: 'Seconde S · Physique-Chimie',
    });
    tasks.push({
      subject: 'Physique-Chimie',
      className,
      series: 'L',
      subTabs: DEFAULT_SUBTABS,
      label: 'Seconde L · Physique-Chimie',
    });
    return tasks;
  }

  if (className === 'Première') {
    const common = ['Français', 'Anglais', 'Histoire', 'Géographie', 'Espagnol', 'Philosophie', 'Économie'];
    for (const subject of common) {
      tasks.push({
        subject,
        className,
        series: subject === 'Économie' ? 'L' : 'S',
        subTabs: DEFAULT_SUBTABS,
        label: `1ère · ${subject}`,
      });
    }
    for (const svtTab of ['S1', 'S2', 'L1', 'L2'] as const) {
      tasks.push({
        subject: 'SVT',
        className,
        series: svtTab,
        subTabs: { ...DEFAULT_SUBTABS, svt1ereTab: svtTab },
        label: `1ère ${svtTab} · SVT`,
      });
    }
    for (const mathTab of ['S', 'L'] as const) {
      tasks.push({
        subject: 'Mathématiques',
        className,
        series: mathTab,
        subTabs: { ...DEFAULT_SUBTABS, math1ereTab: mathTab },
        label: `1ère ${mathTab} · Mathématiques`,
      });
    }
    tasks.push({
      subject: 'Physique-Chimie',
      className,
      series: 'S',
      subTabs: DEFAULT_SUBTABS,
      label: '1ère S · Physique-Chimie',
    });
    tasks.push({
      subject: 'Physique-Chimie',
      className,
      series: 'L',
      subTabs: DEFAULT_SUBTABS,
      label: '1ère L · Physique-Chimie',
    });
    return tasks;
  }

  // Terminale
  const commonTle = ['Français', 'Anglais', 'Histoire', 'Géographie', 'Espagnol', 'Philosophie', 'Économie'];
  for (const subject of commonTle) {
    tasks.push({
      subject,
      className,
      series: subject === 'Économie' ? 'L' : 'S',
      subTabs: DEFAULT_SUBTABS,
      label: `Terminale · ${subject}`,
    });
  }
  for (const tab of ['S', 'L'] as const) {
    tasks.push({
      subject: 'SVT',
      className,
      series: tab,
      subTabs: { ...DEFAULT_SUBTABS, svtTleTab: tab },
      label: `Tle ${tab} · SVT`,
    });
    tasks.push({
      subject: 'Mathématiques',
      className,
      series: tab,
      subTabs: { ...DEFAULT_SUBTABS, mathTleTab: tab },
      label: `Tle ${tab} · Mathématiques`,
    });
    tasks.push({
      subject: 'Physique-Chimie',
      className,
      series: tab,
      subTabs: { ...DEFAULT_SUBTABS, pcTleTab: tab },
      label: `Tle ${tab} · Physique-Chimie`,
    });
  }
  return tasks;
}

async function warmAppShellCache(): Promise<void> {
  if (typeof caches === 'undefined') return;
  try {
    const cache = await caches.open('kaay-jang-courses-cache');
    const urls = [
      '/',
      '/manifest.webmanifest',
      '/pwa-192x192.png',
      '/pwa-512x512.png',
      '/apple-touch-icon.png',
      '/favicon.ico',
      '/assets/aistudio/Screenshot_2026_1208_011921_f6dacd1b.png',
      '/assets/aistudio/images_6f0af628.jpeg',
    ];
    await Promise.allSettled(
      urls.map(async (url) => {
        try {
          const res = await fetch(url, { cache: 'reload' });
          if (res.ok) {
            await cache.put(url, res.clone());
          }
        } catch {
          // ignore individual shell warm error
        }
      })
    );
  } catch {
    // ignore Cache API unavailable errors
  }
}

export async function prefetchOfflineTasks(
  tasks: OfflineTask[],
  scope: 'class' | 'all',
  onProgress: (progress: OfflineProgress) => void
): Promise<{ successCount: number; failedCount: number }> {
  const total = tasks.length;
  let completed = 0;
  let successCount = 0;
  let failedCount = 0;

  onProgress({
    active: true,
    scope,
    completed: 0,
    total,
    label: 'Préparation du cache hors-ligne...',
  });

  await warmAppShellCache();

  const CONCURRENCY = 3;
  let index = 0;

  async function worker() {
    while (index < tasks.length) {
      const currentIdx = index++;
      const task = tasks[currentIdx];
      try {
        await loadCoursesForSelection(task.subject, task.className, task.series, task.subTabs);
        successCount++;
      } catch {
        failedCount++;
      } finally {
        completed++;
        onProgress({
          active: true,
          scope,
          completed,
          total,
          label: task.label,
        });
      }
    }
  }

  const workers = Array.from({ length: Math.min(CONCURRENCY, Math.max(1, tasks.length)) }, () => worker());
  await Promise.all(workers);

  onProgress({
    active: false,
    scope,
    completed: total,
    total,
    label: 'Téléchargement terminé',
  });

  return { successCount, failedCount };
}
