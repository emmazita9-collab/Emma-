import { Product, Testimonial } from './types';

export const BESTSELLERS: Product[] = [
  {
    id: '1',
    name: 'Radiance Renewal Serum',
    tagline: 'Clear, Glowing, Vibrant',
    description: '',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDtNw8IN-yQBgOIVZvx-WBgrjr7o9pcY9EHBgBPq1rd3sSCsLRAqXrBRSJXk26f6HD0rfoLlWW_8eDfrZk0QN3wUu8ZY7kzkFBb8yzVEpe_BkdlJTnHMRLBbDg0tsxjo1IrDieWDLx4fJXrLCVHGPC0VGMOZTJcUWv1SEP9X0gC1LsJX3HhPT9PXzA_VmAGzDoevouDQ5sdajVN0UiRILz5_h5oCVbD_AQAGxGLrM6KBlX2C6L4hPN6Uqb8bQapTtVo_UWUjS4FDI',
    category: 'skincare'
  },
  {
    id: '2',
    name: 'HydraSilk Moisturizer',
    tagline: 'Deep Hydration, Daily Glow',
    description: '',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaiNlZFUC_BtKx2dtJtlk44kNMOyIl5IAAUtA2rfxwOIxIwyAFeGY4pJOybeDtUBgYTLV52i0lNZVwdZBYmuNRG1T72F8UnNM_DxIdTaiGccJSz7S1O4pte5zYusv4j-zeed0hcUfv-uZ-YkgY7MpWpXoJ8PxaIwX3RItRvCclaDGljudkrQZ134DnbRaNE47SoB3I0h02R4J6DzH0xjayZqcON3L_i6XoGKAbP1e372DutQJ43TSEj8mcTHAvzTPT1KnWGrwOZVc',
    category: 'skincare'
  },
  {
    id: '3',
    name: 'Velisse Lip Nectar',
    tagline: 'Soothing Nourishment',
    description: '',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWaQZYhPl8K6VVnqqqFNCWp0dB5naUXqgPDVQlo5qmY5n-QgresP7JCc4P_sYghrQTY6iiW1NwsV5L1IAWAMF2ZXs49OMCs3KuGaD7pEdXBu82rrzR8_VS9bx2JI9t9Dc4N-rc4by3La11dxWtUuTA9B8KwP0N8Wa0K37w8_a1tebIBGRAFq1OodTqs77qm49-CM_G6Q01USCVD1jK7IZVZmv2pdk654rKYadvlM8yYHUDS_hX1l2xF-QfJeylorjQHLap0nA_DWg',
    category: 'skincare'
  },
  {
    id: '4',
    name: 'Botanic Cleanse Gel',
    tagline: 'Pure Botanical Cleanse',
    description: '',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG4wY0zKOvdbgx5C1sNQVuM3zJYf6aR2mmpQiG8DYuxtSK6ZoeAhUedI93SIgaJvaNlmWxxbTbHtqth1bPYOW65D-9D0mO50oTNvSqSIyoKHH_FFixn_9iEVHgsNMZGjdER40kKmj4pO0KdzmLJhiVr0lpVu5XFW_CmPzmdoWZiYCZ73MLAEnlAbNn3pXkzWeOGwLg-1ZXuvbhXb2lbIWpj4lpQGt5nlCf6gOYczV2N4b_6b5c3o-fRdWybxzL4LrWUd7p1HNp6eI',
    category: 'skincare'
  }
];

export const HAIR_COLLECTION: Product[] = [
  {
    id: 'h1',
    name: 'Nourishing Hair Mask',
    tagline: 'Deep Repair & Shine',
    description: 'A luxurious treatment that penetrates deep into the fiber for ultimate restoration.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-bgSVzESLPCN4qUyoDxeIq8d8cG5sPMgfzY654hlWTjKerzX9j5L5PTsD2sTDsBpht6rpIxl95GkvrJ4t8Gterb2XJ4LQZAz8bMUDKQl4PjdZBTtXMqtaygjaKXYCW4VzlxD_WSz-sgW02vC0SXokxUIeKnRXVvTPeQOczxzZ1w0NC9jNlKMymsUyG-77DNaJ-Cn78oWqe3cauh9lKKPRjj4o1A6DBaD1nh2gZt07s4sSsXg7hYs6TrCB-IKhPjHjK4RW516JQis',
    category: 'haircare'
  },
  {
    id: 'h2',
    name: 'Scalp Revitalizing Serum',
    tagline: 'Roots Strength & Vitality',
    description: 'Balance and stimulate your scalp with our concentrated botanical blend.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOZFiz-bIMMEo1IJiwKyTTw_0kkQnozxv3jeVAVp2IysI2qIFGpVvxSkgK4N0x9aFq_MVPOcl9trw4EuJP6ADqRfZ4sj3dJxPsgvhLL9pcYrGB8P7xUGlJhrghMIKcLc2pU5HAX9iACDXloTchLJGVueB5jeCJa8pHi34oRZ921X5P80Df-rNLFaCxgsjQOd153Hbbd3fujUjrbXXfjUZuAuW3KFIOcd_5kGHZAdK_q0UhtfPcgWE8WusMA5UZCES35glpSdR1Oik',
    category: 'haircare'
  },
  {
    id: 'h3',
    name: 'Silk Finish Oil',
    tagline: 'Anti-Frizz & Gloss',
    description: 'The final touch for weightless shine and incredible softness.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMAbzPlr4jPaFU6C6GZ_fx_vssbpgEYyT4xM9I2QnJkYY8At538pprYhp3IoQ96QQOShk53seN05nBXd13JBVUsiCSBr-lh8v_pYUebRDkzFPxZryKSdIz7EigHMGJRLc44qm1c8FXc55zXtdzAR3CpNjdwYCkNx7WJbveuQk5CqY6GwEyFxFiSDXfixV5fO3F_5zVt33AqJOMhVS11_XqrUssW6pOuvQ3b19bOdavLxQVp-UYJQg2m4BJHMTTAzI2-yYtJ8vDAzk',
    category: 'haircare'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: "My skin has never looked this fresh. The serum is magic!",
    author: "Taylor M.",
    rating: 5
  }
];
