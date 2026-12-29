export interface ITeamMember {
  id: number;
  name: string;
  position: string;
  bio: string;
  image: string;
}

export interface ICompanyValue {
  title: string;
  description: string;
  icon: "FaLeaf" | "FaGlobe" | "FaUser" | "FaHandshake" | "FaMapMarkedAlt";
}

export interface ITestimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export interface IGalleryImage {
  id: number;
  src: string;
  alt: string;
  caption: string;
}

export interface IStatItem {
  value: string;
  label: string;
}
