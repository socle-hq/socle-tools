import { AudioWaveform, FileText, Film, Image, type LucideIcon } from 'lucide-react'
import type { FileKind } from './api/api'

export const KIND_ICONS: Record<FileKind, LucideIcon> = {
  pdf: FileText,
  image: Image,
  video: Film,
  audio: AudioWaveform,
  other: FileText,
}
