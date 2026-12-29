export type LeadershipRole = {
  name?: string
  title: string
  responsibility: string
  accentClass?: string
}

export const founder: LeadershipRole = {
  title: 'Founder / Managing Director',
  responsibility: 'Overall leadership',
}

export const directors: LeadershipRole[] = [
  {
    title: 'Director, Technology',
    responsibility: 'Technology domain',
    accentClass: 'border-technologies',
  },
  {
    title: 'Director, Education',
    responsibility: 'Education domain',
    accentClass: 'border-education',
  },
  {
    title: 'Director, Innovation',
    responsibility: 'Innovation domain',
    accentClass: 'border-innovation',
  },
  {
    title: 'Director, Social Impact',
    responsibility: 'Social Impact domain',
    accentClass: 'border-impact',
  },
]

export const operationsHead: LeadershipRole = {
  title: 'Finance & Operations Head',
  responsibility: 'Central operations',
  accentClass: 'border-gold-500',
}
