// Photography section content. Drop image files into public/photos/ (see the README there)
// and add an entry per image. While this array is empty, the section shows only a compact
// strip with the two Instagram links.

export type PhotoAccount = 'frame-theory' | 'afterlight';

export interface Photo {
  src: string;
  alt: string;
  account: PhotoAccount;
}

export const PHOTOS: Photo[] = [];

export const PHOTO_ACCOUNTS: Record<PhotoAccount, { label: string; handle: string; url: string }> = {
  'frame-theory': {
    label: 'The Frame Theory',
    handle: '@frame_theory.ig',
    url: 'https://www.instagram.com/frame_theory.ig?cnvx=ODJlZWVraWNmNnk3',
  },
  afterlight: {
    label: 'Afterlight',
    handle: '@afterlight.dark',
    url: 'https://www.instagram.com/afterlight.dark?evlk=bThtN3JyaG45a3dm',
  },
};
