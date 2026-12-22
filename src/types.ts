export type StudyCategory = 'All' | 'Branding' | 'UI/UX' | 'Development' | 'Motion' | 'Print';

export type ChannelName = 'Cyan' | 'Magenta' | 'Yellow' | 'Key';

export type MotionPreference = 'system' | 'reduce' | 'full';

export interface OpStudy {
  id: string;
  title: string;
  slug: string;
  category: Exclude<StudyCategory, 'All'>;
  year: number;
  summary: string;
  description: string;
  image: string;
  accent: string;
  channels: ChannelName[];
  metrics: string[];
  featured?: boolean;
}

export interface FilterState {
  category: StudyCategory;
  query: string;
  channel: ChannelName | 'All';
}

export interface ApiResponse<T> {
  ok: boolean;
  data: T;
  error?: string | null;
  message?: string | null;
}

export interface MotionPreferenceState {
  preference: MotionPreference;
  reduced: boolean;
  setPreference?: (preference: MotionPreference) => void;
}

export interface ArchiveQuery {
  category?: StudyCategory;
  channel?: ChannelName | 'All';
  query?: string;
}

export interface ChannelTelemetry {
  channel: ChannelName;
  intensity: number;
  offset: number;
  enabled: boolean;
}

export interface CanvasRendererFrame {
  width: number;
  height: number;
  time: number;
  pointerX: number;
  pointerY: number;
  zoom: number;
  glitch: number;
}

export interface CanvasRenderer {
  id: string;
  label: string;
  render: (ctx: CanvasRenderingContext2D, frame: CanvasRendererFrame) => void;
}

export default {};