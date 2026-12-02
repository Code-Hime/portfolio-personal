// Global type definitions

export interface Project {
  projectName: string
  descText: string
  imageUrl: string
  imageAltText: string
  roleText: string
}

/** A Figma design shown on the Portfolio page as a click-to-load embed. */
export interface Design {
  title: string
  embedUrl: string
  /** Optional screenshot in public/ shown before the embed loads. */
  previewImage?: string
}

export interface Interest {
  prependIcon: string
  label: string
  appendIcon?: string
}

/** A short label/value pair shown as a pill (e.g. the About "Currently" list). */
export interface DetailItem {
  label: string
  value: string
}

export interface NavLink {
  to: string
  label: string
}

export type StickerShape = 'heart' | 'star' | 'burst' | 'hexagon' | 'squircle' | 'circle'

export interface Profile {
  name: string
  title: string
  description: string
  /** Abbreviated description for tight UI spots (the About "Title" pill). */
  shortDescription: string
  email: string
  location: string
  pronouns: string
  pet: string
}
