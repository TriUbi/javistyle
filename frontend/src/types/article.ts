export interface Article {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  photo: string;
  alt: string;
  time: string;
  sections: [heading: string, body: string][];
}
