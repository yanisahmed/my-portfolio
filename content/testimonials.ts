/**
 * Client testimonials.
 *
 * This array is intentionally EMPTY. The testimonial section renders nothing
 * until genuine, verifiable client feedback is supplied — no invented names,
 * companies, headshots or ratings.
 *
 * To enable the section, add entries of the shape below and set the array to
 * a non-empty list. The section will render automatically.
 */

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

export const testimonials: Testimonial[] = [];
