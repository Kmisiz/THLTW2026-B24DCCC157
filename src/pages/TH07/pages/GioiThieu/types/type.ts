export interface ISocialLink {
  icon: string;
  url: string;
  label: string;
}

export interface IAuthorInfo {
  name: string;
  avatar: string;
  bio: string;
  skills: string[];
  socials: ISocialLink[];
}
