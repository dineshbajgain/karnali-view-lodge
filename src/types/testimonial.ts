export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: { en: string; ne: string };
  source: string;
  date?: string;
}
