import sakshiProfile from "../content/sakshi/profile.json";
import sharveshProfile from "../content/sharvesh/profile.json";

export type ContentLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterAction = ContentLink & {
  variant?: "outline" | "solid";
};

export type ImageRef = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  objectPosition?: string;
};

export type ProjectMetric = {
  value: string;
  label: string;
  note?: string;
};

export type ProjectSection = {
  title: string;
  body: string[];
  bullets?: string[];
};

export type Project = {
  slug: string;
  title: string;
  detailTitleLines?: string[];
  tone: string;
  image: string;
  imageAlt: string;
  headline: string;
  description: string;
  summary: string;
  role: string;
  period: string;
  type: string;
  metrics: ProjectMetric[];
  tags: string[];
  cta: string;
  links: ContentLink[];
  sections: ProjectSection[];
};

export type TimelineItem = {
  company: string;
  period: string;
  role: string;
  description: string;
  highlights: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type InterestItem = {
  label: string;
  text: string;
};

export type StoryBlock = {
  heading: string;
  lead: string;
  paragraphs: string[];
  pull?: string;
};

export type ContactRow = ContentLink & {
  value: string;
};

export type HeroLayout = {
  titleFontSize?: string;
  titleRowFontSize?: string;
  titleTopScale?: string;
  titleRowScale?: string;
  titleLeftWidth?: string;
  titleRightWidth?: string;
  portraitFlex?: string;
  portraitHeight?: string;
  portraitAspect?: string;
  tabletTitleFontSize?: string;
  tabletTitleRowFontSize?: string;
  tabletTitleGrid?: string;
  mobileTitleFontSize?: string;
  mobileTitleRowFontSize?: string;
  mobileTitleGrid?: string;
  mobilePortraitHeight?: string;
};

export type PortfolioProfile = {
  id: string;
  name: string;
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    intro: string;
    firstName: string;
    lastName: {
      full: string;
      left: string;
      right: string;
    };
    tagline: string;
    focus?: string;
    portrait: ImageRef;
    portraitCursorLabel: string;
    layout?: HeroLayout;
  };
  navLinks: ContentLink[];
  work: {
    headingLines: string[];
    intro: string;
    projects: Project[];
  };
  experience: TimelineItem[];
  closing: {
    ariaLabel: string;
    items: Array<{
      eyebrow: string;
      title?: string;
      body?: string;
      entries?: Array<{
        title: string;
        detail?: string;
        note?: string;
        period?: string;
        href?: string;
      }>;
    }>;
  };
  footer: {
    ariaLabel: string;
    socialLinks: ContentLink[];
    wordmark: Required<Pick<ImageRef, "src" | "alt" | "width" | "height">>;
    actions: FooterAction[];
  };
  about: {
    metadata: {
      title: string;
      description: string;
    };
    title: string;
    portrait: ImageRef;
    shortVersion: StoryBlock;
    story: StoryBlock;
    skillsHeading: string;
    skillGroups: SkillGroup[];
    interests: {
      heading: string;
      items: InterestItem[];
    };
    currently: {
      heading: string;
      paragraphs: string[];
      contactRows: ContactRow[];
    };
  };
  contact: {
    metadata: {
      title: string;
      description: string;
    };
    titleLines: string[];
    intro: string;
    rows: ContactRow[];
  };
};

export const profiles = {
  sakshi: sakshiProfile as PortfolioProfile,
  sharvesh: sharveshProfile as PortfolioProfile,
};

export type ProfileId = keyof typeof profiles;

function getProfileId(): ProfileId {
  const requestedProfile = process.env.PORTFOLIO_PROFILE?.trim().toLowerCase();

  if (requestedProfile && requestedProfile in profiles) {
    return requestedProfile as ProfileId;
  }

  return "sharvesh";
}

export const activeProfileId = getProfileId();
export const activeProfile = profiles[activeProfileId];
