export interface ParentInfo {
  father: string;
  fatherQualification?: string;
  fatherAffiliation?: string;
  mother: string;
  motherQualification?: string;
  location: string;
}

export interface PersonInfo {
  name: string;
  qualification: string;
  organization: string;
}

export interface EventInfo {
  title: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  provisional?: boolean;
  provisionalNote?: string;
}

export interface SceneTiming {
  id:
    | 'palace-doors'
    | 'ganesha'
    | 'wedding-invitation'
    | 'couple-portrait'
    | 'wedding-ceremony'
    | 'reception'
    | 'family-closing';
  label: string;
  startSec: number;
  endSec: number;
}

export const weddingConfig = {
  bride: {
    name: 'K. Teyashree',
    qualification: 'B.E',
    organization: 'HI Tech Calibration Service Pvt Ltd, Chennai',
  } satisfies PersonInfo,

  groom: {
    name: 'S. Balakrishnan',
    qualification: 'B.E',
    organization: 'Sri Ayya Builders - Nadar Uvari',
  } satisfies PersonInfo,

  brideParents: {
    father: 'Mr. C. Kalaiselvan',
    fatherQualification: 'B.A',
    fatherAffiliation: 'TamilNadu Mercantile Bank Ltd',
    mother: 'Mrs. K. Jeyanthi',
    motherQualification: 'M.A',
    location: 'Appuvilai',
  } satisfies ParentInfo,

  groomParents: {
    father: 'Mr. A. Suyambu Durai Nadar',
    mother: 'Mrs. S. Kosolai Mani',
    location: 'Nadar Uvari',
  } satisfies ParentInfo,

  wedding: {
    title: 'Wedding Ceremony',
    date: 'Wednesday, 10 February 2027',
    time: '7:00 AM to 10:30 AM',
    venue: 'Raja Mahal',
    location: 'Thisaiyanvilai, Idaiyankudi Main Road',
  } satisfies EventInfo,

  /**
   * TEMPORARY RECEPTION DATA:
   * The original invitation card does not specify separate reception details.
   * Update this block (and set `provisional: false`) once reception details are confirmed.
   */
  reception: {
    title: 'Grand Reception',
    date: 'Wednesday, 10 February 2027',
    time: '9:00 AM to 10:30 AM',
    venue: 'Raja Mahal',
    location: 'Thisaiyanvilai, Idaiyankudi Main Road',
    provisional: true,
    provisionalNote:
      'Provisional schedule: currently mirrors the wedding ceremony details and awaits final confirmation.',
  } satisfies EventInfo,

  wording: {
    openingSubtitle: 'You are cordially invited',
    openButton: 'Open Invitation',
    invitationMessage:
      'Cordially invite your esteemed presence with your family and friends on the auspicious occasion of the wedding of our daughter.',
    closingPrefix: 'With best compliments from',
    closingAudience: 'Friends & Family',
    closingFull: 'With best compliments from Friends & Family.',
  },

  venue: {
    name: 'Raja Mahal',
    address: 'Thisaiyanvilai, Idaiyankudi Main Road',
    mapsQuery: 'Raja Mahal, Thisaiyanvilai, Idaiyankudi Main Road, Tamil Nadu, India',
    get mapsUrl() {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.mapsQuery)}`;
    },
  },

  countdown: {
    /** 10 February 2027, 9:00 AM IST (Asia/Kolkata = UTC+05:30) */
    targetIso: '2027-02-10T09:00:00+05:30',
    timezone: 'Asia/Kolkata',
    completedMessage:
      'With joyous hearts, K. Teyashree & S. Balakrishnan are now united in marriage. Thank you for your blessings!',
  },

  audio: {
    src: './audio/wedding-music.m4a',
    fallbackSrc: './audio/tamil-wedding-nadaswaram.wav',
    label: 'Traditional Tamil Wedding Music',
    defaultVolume: 0.55,
  },

  animation: {
    totalDurationSec: 42,
    scenes: [
      { id: 'palace-doors', label: 'Palace Doors', startSec: 0, endSec: 4.5 },
      { id: 'ganesha', label: 'Lord Ganesha', startSec: 4.5, endSec: 10 },
      { id: 'wedding-invitation', label: 'Invitation', startSec: 10, endSec: 17.5 },
      { id: 'couple-portrait', label: 'The Couple', startSec: 17.5, endSec: 22.5 },
      { id: 'wedding-ceremony', label: 'Wedding', startSec: 22.5, endSec: 28.5 },
      { id: 'reception', label: 'Reception', startSec: 28.5, endSec: 35 },
      { id: 'family-closing', label: 'Family', startSec: 35, endSec: 42 },
    ] satisfies SceneTiming[],
  },
} as const;
