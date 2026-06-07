/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Optimizes Cloudinary image URLs by injecting compression and scaling parameters
 * to prevent image load lag and layout shifts.
 */
export function optimizeCloudinaryUrl(url: string): string {
  if (!url) return '';
  if (url.includes('cloudinary.com')) {
    // Check for specific q_auto/f_auto pattern and replace it
    if (url.includes('/upload/q_auto/f_auto/')) {
      return url.replace('/upload/q_auto/f_auto/', '/upload/f_auto,q_auto,w_1200,c_limit/');
    }
    // General fallback for normal /upload/ path
    if (url.includes('/upload/')) {
      return url.replace('/upload/', '/upload/f_auto,q_auto,w_1200,c_limit/');
    }
  }
  return url;
}

// All raw links as listed in constraints
export const IMAGES_RAW = {
  // Home Page
  homeHero1: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg',
  homeHero2: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg',
  homeServiceHighlightBg: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941746/naksha-banwao-3ddHcjHmiGw-unsplash_jdslxv.jpg',
  homeBefore: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941823/sebastian-herrmann-ysqlsEnWpLg-unsplash_pbv806.jpg',
  homeAfter: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941801/ronnie-george-S0-e9aITeHc-unsplash_ogymgo.jpg',

  // Project 1
  project1Before: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941813/sandy-millar-u1KG_wZTnkg-unsplash_kglxsg.jpg',
  project1After: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg',
  project1Gallery: [
    'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941380/iwood-R5v8Xtc0ecg-unsplash_nfr6rt.jpg',
    'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941776/roberto-nickson-emqnSQwQQDo-unsplash_vrhxtd.jpg',
    'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941755/naksha-banwao-nAFuA8t5K9Y-unsplash_v8sxdy.jpg',
  ],

  // Project 2
  project2Before: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941769/olek-buzunov-cm-gqu42F20-unsplash_gmblqa.jpg',
  project2After: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg',
  project2Gallery: [
    'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941832/serhat-beyazkaya-ayWgRkCk2sQ-unsplash_whjzpo.jpg',
    'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941380/iwood-R5v8Xtc0ecg-unsplash_nfr6rt.jpg',
    'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941885/zac-gudakov-ztWpwTEx728-unsplash_b2wvie.jpg',
  ],

  // Project 3
  project3Before: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941363/house_decoration_fgbtju.jpg',
  project3After: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941867/spacejoy-YI2YkyaREHk-unsplash_t2s8ka.jpg',
  project3Gallery: [
    'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg',
    'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg',
    'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941100/collov-home-design-4_jQL4JCS98-unsplash_borowp.jpg',
  ],

  // Services Page
  serviceBangunBaru: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg',
  serviceRenovasi: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg',
  serviceArsitektur: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg',
  serviceKomersial: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941346/etienne-girardet-sgYamIzhAhg-unsplash_vvnxjq.jpg',

  // About Us Page
  aboutTeam: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941792/ronnakorn-triraganon-IvEYfb-3B70-unsplash_fwhdz6.jpg',
  aboutFounder: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778943896/15ba0e3c10587844c0e73ad425d1adcd_gedrjd.jpg',
};

// Optimised Object exports
export const IMAGES = {
  homeHero1: optimizeCloudinaryUrl(IMAGES_RAW.homeHero1),
  homeHero2: optimizeCloudinaryUrl(IMAGES_RAW.homeHero2),
  homeServiceHighlightBg: optimizeCloudinaryUrl(IMAGES_RAW.homeServiceHighlightBg),
  homeBefore: optimizeCloudinaryUrl(IMAGES_RAW.homeBefore),
  homeAfter: optimizeCloudinaryUrl(IMAGES_RAW.homeAfter),

  project1Before: optimizeCloudinaryUrl(IMAGES_RAW.project1Before),
  project1After: optimizeCloudinaryUrl(IMAGES_RAW.project1After),
  project1Gallery: IMAGES_RAW.project1Gallery.map(url => optimizeCloudinaryUrl(url)),

  project2Before: optimizeCloudinaryUrl(IMAGES_RAW.project2Before),
  project2After: optimizeCloudinaryUrl(IMAGES_RAW.project2After),
  project2Gallery: IMAGES_RAW.project2Gallery.map(url => optimizeCloudinaryUrl(url)),

  project3Before: optimizeCloudinaryUrl(IMAGES_RAW.project3Before),
  project3After: optimizeCloudinaryUrl(IMAGES_RAW.project3After),
  project3Gallery: IMAGES_RAW.project3Gallery.map(url => optimizeCloudinaryUrl(url)),

  serviceBangunBaru: optimizeCloudinaryUrl(IMAGES_RAW.serviceBangunBaru),
  serviceRenovasi: optimizeCloudinaryUrl(IMAGES_RAW.serviceRenovasi),
  serviceArsitektur: optimizeCloudinaryUrl(IMAGES_RAW.serviceArsitektur),
  serviceKomersial: optimizeCloudinaryUrl(IMAGES_RAW.serviceKomersial),

  aboutTeam: optimizeCloudinaryUrl(IMAGES_RAW.aboutTeam),
  aboutFounder: optimizeCloudinaryUrl(IMAGES_RAW.aboutFounder),
};
