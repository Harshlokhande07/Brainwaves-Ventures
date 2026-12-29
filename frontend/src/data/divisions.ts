export type Division = {
  number: string
  name: string
  shortName: string
  focus: string
  overview: string
  focusAreas: string[]
  director?: string
  route: '/technologies' | '/education' | '/innovation' | '/social-impact'
  accentClass: 'bg-technologies' | 'bg-education' | 'bg-innovation' | 'bg-impact'
  textAccentClass: 'text-technologies' | 'text-education' | 'text-innovation' | 'text-impact'
  borderAccentClass: 'border-technologies' | 'border-education' | 'border-innovation' | 'border-impact'
}

export const divisions: Division[] = [
  {
    number: '01',
    name: 'Brainwaves Technologies',
    shortName: 'Technologies',
    focus: 'AI, Data Science, Software, IT, IoT and digital solutions',
    overview: 'Brainwaves Technologies focuses on applying technology and digital solutions across AI, data science, software, IT and IoT.',
    focusAreas: ['Artificial Intelligence', 'Data Science', 'Software Development', 'Information Technology', 'Internet of Things'],
    route: '/technologies',
    accentClass: 'bg-technologies',
    textAccentClass: 'text-technologies',
    borderAccentClass: 'border-technologies',
  },
  {
    number: '02',
    name: 'Brainwaves Education',
    shortName: 'Education',
    focus: 'EdTech, training, research, skill development and consulting',
    overview: 'Brainwaves Education supports learning, training, research, skill development and educational consulting initiatives.',
    focusAreas: ['Educational Technology', 'Professional Training', 'Research', 'Skill Development', 'Education Consulting'],
    route: '/education',
    accentClass: 'bg-education',
    textAccentClass: 'text-education',
    borderAccentClass: 'border-education',
  },
  {
    number: '03',
    name: 'Brainwaves Innovation',
    shortName: 'Innovation',
    focus: 'Startups, incubation, entrepreneurship, manufacturing and projects',
    overview: 'Brainwaves Innovation provides a structured domain for startup thinking, incubation, entrepreneurship, manufacturing and project development.',
    focusAreas: ['Startup Development', 'Incubation', 'Entrepreneurship', 'Manufacturing', 'Project Development'],
    route: '/innovation',
    accentClass: 'bg-innovation',
    textAccentClass: 'text-innovation',
    borderAccentClass: 'border-innovation',
  },
  {
    number: '04',
    name: 'Brainwaves Social Impact',
    shortName: 'Social Impact',
    focus: 'Women empowerment, rural development, sustainability and community initiatives',
    overview: 'Brainwaves Social Impact advances community-focused work through women empowerment, rural development, sustainability and social initiatives.',
    focusAreas: ['Women Empowerment', 'Rural Development', 'Sustainability', 'Community Initiatives', 'Social Development'],
    route: '/social-impact',
    accentClass: 'bg-impact',
    textAccentClass: 'text-impact',
    borderAccentClass: 'border-impact',
  },
]
