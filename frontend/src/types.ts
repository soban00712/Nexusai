export interface Model {
  id: string;
  icon: string;
  bg: string;
  name: string;
  lab: string;
  org: string;
  desc: string;
  tags: string[];
  badge: string;
  badgeClass: string;
  rating: number;
  reviews: number;
  price: string;
  types: string[];
  price_start: number;
}

export interface Lab {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface ModelVariation {
  id: string;
  icon: string;
  name: string;
  tag: string;
  desc: string;
  ctx: string;
  speed: string;
  price: string;
  updated: string;
  badge: string;
  benefits: string[];
}

export interface ResearchItem {
  date: string;
  org: string;
  title: string;
  summary: string;
}
