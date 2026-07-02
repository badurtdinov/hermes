export type SiteSpec = {
  niche: string
  goal: string
  trustSignals: string[]
  sections: string[]
  compliance: {
    hasForms: boolean
    usesAnalytics: boolean
    requires152FZ: boolean
  }
}

export const defaultSiteSpec: SiteSpec = {
  niche: 'beauty salon',
  goal: 'increase bookings and trust',
  trustSignals: ['reviews', 'masters', 'portfolio', 'pricing'],
  sections: ['hero', 'social-proof', 'services', 'masters', 'portfolio', 'process', 'pricing', 'faq', 'contact'],
  compliance: {
    hasForms: true,
    usesAnalytics: false,
    requires152FZ: true,
  },
}
