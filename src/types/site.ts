import type { CSSProperties } from 'react';

export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

export type MediaSource = 'local' | 'cloudinary';

export interface MediaAsset {
  source: MediaSource;
  path: string | null;
  alt: string;
}

export type EventCategory =
  | 'ag'
  | 'events'
  | 'workshops'
  | 'industrial-visits'
  | 'competitions'
  | 'conferences-and-talks'
  | 'ieee-day'
  | string;

export interface ChapterEvent {
  id: string;
  dbId?: string;
  title: string;
  date: string;
  category: EventCategory;
  location: string;
  description: string;
  sourceUrl: string;
  featured?: boolean;
  photos: string[];
}

export interface FeaturedEvent {
  id: string;
  title: string;
  date: string;
  category: string;
  location: string;
  description: string;
  sourceUrl?: string;
  media: MediaAsset;
}

export interface Officer {
  id: string;
  name: string;
  role: string;
  shortRole: string;
  initials: string;
  mandate: string;
  media: MediaAsset;
}

export interface PreviousOfficer {
  id?: string;
  name: string;
  role: string;
  mandate?: string;
}

export interface OfficersData {
  current: Officer[];
  previous: PreviousOfficer[];
}

export interface GalleryPhoto {
  id: string;
  section: string;
  category: string;
  caption: string;
  date: string;
  media: MediaAsset;
}

export interface ChapterInfo {
  name: string;
  fullName: string;
  mandate: string;
  tagline: string;
  subtitle: string;
  email: string;
  phone: string;
  address: string;
  sbWebsite: string;
  socials: {
    facebook: string;
    linkedin: string;
    instagram: string;
  };
}

export type PillarIconName = 'Factory' | 'Cpu' | 'Network';

export interface ChapterPillar {
  number: string;
  icon: PillarIconName;
  title: string;
  description: string;
  metric: string;
}

export interface TechnicalDomain {
  code: string;
  title: string;
  description: string;
}

export interface FeaturedCover {
  path: string;
  alt: string;
}

export interface BootcampEdition {
  edition: string;
  vtools: string;
  year: string;
  date: string;
  theme: string;
  location: string;
  summary: string;
  highlights: string[];
  photos: MediaAsset[];
}

export interface GaugeStat {
  id: string;
  value: string;
  unit: string;
  label: string;
  detail: string;
  reading: number;
  scale: [string, string, string];
}

export interface HomeMoment {
  id: string;
  src: string;
  alt: string;
  title: string;
  year: string;
  width: number;
  height: number;
}

export interface SponsorItem {
  id: string;
  name: string;
  file: string;
  width: number;
  height: number;
  hideName?: boolean;
}

export interface OfficerLink {
  linkedin: string;
  email: string;
}

export interface LightboxPhoto {
  src?: string;
  alt?: string;
  caption?: string;
  date?: string;
  link?: string;
  source?: MediaSource;
  path?: string | null;
  media?: MediaAsset;
}
