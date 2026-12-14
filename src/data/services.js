import services1 from '../data/servicesAssets/services1.webp';
import services2 from '../data/servicesAssets/services2.webp';
import services3 from '../data/servicesAssets/services3.webp';
import service6 from '../data/servicesAssets/service6.webp';



export const services = [
    {
        id: 4,
        slug: 'app-digital-products',
        title: 'Apps & Digital Products',
        subtitle: 'Web apps, desktop apps and tools for your team.',
        description: 'I design and build apps around the job they need to do. That might mean giving a team one place to manage work spread across spreadsheets, or helping new users complete their first task in an existing app.',
        bullets: [
            'User flows and interface design',
            'Clickable prototypes',
            'Web and desktop development',
        ],
        client: 'I can help you build a first version or improve a specific part of an app, such as onboarding or the screens people use most.',
        image: service6,
    },
    {
        id: 1,
        slug: 'ux-research-prototyping',
        title: 'UX Research & Prototyping',
        subtitle: 'Find where people get stuck and test a different flow.',
        description: 'I use interviews and surveys to understand how people do a task today. Then I sketch a different flow and build a clickable prototype you can try before development.',
        bullets: [
            'User Interviews & Surveys',
            'Workflow Analysis & User Journeys',
            'Wireframing & Interactive Prototypes',
        ],
        client: 'For teams planning a new feature or reworking a difficult part of an existing product.',
        image: services1,
    },
    {
        id: 2,
        slug: 'landing-pages-3d-web-experiences',
        title: 'Landing Pages & 3D Experiences',
        subtitle: 'Landing pages for launches, bookings and campaigns.',
        description: 'I design the page around the action you want visitors to take, such as booking a table or signing up. I can add 3D or WebGL when visitors need to explore an object or an environment.',
        bullets: [
            'Custom 3D Modeling & Animation',
            'Interactive WebGL Experiences',
            'Responsive & Performance-Optimized Design',
        ], 
        client: 'For teams launching a product, running a campaign or showing something visitors can explore in 3D.',
        image: services2,
    },
    {
        id: 3,
        slug: 'web-development-cms',
        title: 'Custom Web Development & CMS',
        subtitle: 'Websites you can update yourself.',
        description: 'I build custom websites in code with Vue and Nuxt. If your team needs to publish updates, I set up a CMS for the content you edit, such as services, opening hours or portfolio projects.',
        bullets: [  
            'Custom Website Development',
            'CMS Setup',
            'Performance & Technical SEO',
        ],
        client: 'For businesses and independent professionals launching a site or replacing one that’s hard to update.',
        image: services3,
    },
];

import services4 from '../data/servicesAssets/services4.webp'
import services5 from '../data/servicesAssets/services5.webp'
import service7 from './servicesAssets/service7.webp'

export const otherServices = [
    {
        id: 3,
        slug: 'social-media-content-marketing',
        title: 'Social Media & Content Marketing',
        subtitle: 'Social media management, copy and photo shoots.',
        description: 'I plan the calendar and write the copy. I work with a professional photographer to produce content for posts, carousels and reels.',
        metaDescription: 'Social media management and content production with a professional photographer. Choose a package of 8, 12 or 20 pieces of content.',
        bullets: ['8, 12 or 20 pieces of content', 'Content calendar and copy', 'Professional photography'],
        client: 'For businesses and organisations that want a regular social presence and original photos of their work.',
        image: service7,
        caseStudySlug: 'atlas-pro-social-media-management-content-strategy',
        caseStudyLabel: 'See the Atlas Pro case study',
    },
    {
        id: 1,
        slug: 'brand-identity-graphic-design',
        title: 'Brand Identity & Graphic Design',
        subtitle: 'Creating visually cohesive brand identities that resonate with your audience.',
        description:
            'I design logos, choose colours and type, and put the rules in a brand guide. I can also apply the identity to print materials, your website and social graphics.',
        bullets: [
            'Logo Design & Brand Guidelines',
            'Marketing Collateral & Print Design',
            'Social Media Graphics & Digital Assets',
        ],
        client:
            'For businesses and individuals seeking to establish or refresh their brand identity through professional graphic design services.',
        image: services4,
    },
    {
        id: 2,
        slug: 'digital-project-consultation-and-support-in-development',
        title: 'Digital Project Consulting',
        subtitle: 'Plan the next release or get help with work already underway.',
        description:
            'I can help you decide what goes into a first release or take on part of a project already underway, from reworking screens to building components.',
        bullets: [
            'Project Consultation & Ideation',
            'Custom Solutions Tailored to Your Needs',
            'Ongoing Support & Collaboration',
        ],
        client:
            'For anyone with a digital project idea looking for professional support and collaboration to bring it to life.',
        image: services5,
    },
]
