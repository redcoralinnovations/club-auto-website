import { brand } from './brand'

export const screenshots = {
  dashboard: {
    src: '/screenshots/dashboard3.png',
    alt: `${brand.productName} club administration dashboard`,
  },
  members: {
    src: '/screenshots/member.png',
    alt: `${brand.productName} member directory`,
  },
  attendance: {
    src: '/screenshots/attendance.png',
    alt: `${brand.productName} class attendance register`,
  },
  programmes: {
    src: '/screenshots/program.png',
    alt: `${brand.productName} member programme enrollment screen`,
  },
  grading: {
    src: '/screenshots/grading.png',
    alt: `${brand.productName} grading seat arrangement screen`,
  },
  events: {
    src: '/screenshots/event-management.png',
    alt: `${brand.productName} event management screen`,
  },
  signIn: {
    src: '/screenshots/sign-in2.png',
    alt: `${brand.productName} member sign-in screen`,
  },
} as const
