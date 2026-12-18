export const personal = {
  name: 'Tarun Kumar Jha',
  shortName: 'Tarun Jha',
  role: 'Software Engineer · MERN Stack Developer',
  email: 'jhatarunkumar50@gmail.com',
  phone: '+917488605560',
  phoneDisplay: '+91 74886 05560',
  github: 'https://github.com/jhatarun50',
  linkedin: 'https://www.linkedin.com/in/tarunjhaaa/',
  travobyte: 'https://www.travobyte.com',
  resume: '/assets/resume.pdf',
}

export const socialLinks = [
  { label: 'GitHub', href: personal.github, icon: 'github', external: true },
  { label: 'LinkedIn', href: personal.linkedin, icon: 'linkedin', external: true },
  { label: 'Email', href: `mailto:${personal.email}`, icon: 'mail' },
]

export const navigation = [
  ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'],
  ['Experience', 'experience'], ['Education', 'education'], ['Contact', 'contact'],
]
