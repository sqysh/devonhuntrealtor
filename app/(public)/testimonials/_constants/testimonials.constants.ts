export type Testimonial = {
  title: string;
  desc: string;
  name: string;
  type: string;
  /** Optional headshot under /public; initials are shown without one. */
  img?: string;
};

/** Newest first. Quotes are as the clients wrote them. */
export const TESTIMONIALS: Testimonial[] = [
  {
    title: "Bought & Sold!",
    desc: "Devon was just awesome to work with. He was very dedicated and professional. He helped us buy and sell a house. We where worried the process was going to be long and painful. However Devon made it flow just right and now we are happily enjoying our new home and pool!",
    name: "Amanda Howell",
    type: "Seller & Buyer",
  },
  {
    title: "Several offers on our home within just a few days",
    desc: "Devon was such a pleasure to deal with when selling our home that we owned for over 30 years. He was always available if we had any questions, or concerns. He made the entire process go very smoothly and he was able to get us several offers on our home within just a few days. We highly recommend him to anyone looking to sell or buy a home!",
    name: "John & Laurie Barrows",
    type: "Seller",
  },
  {
    title: "Knowledgeable, accommodating, communicative",
    desc: "Devon is everything one could hope to find in a great real estate agent. Knowledgeable, accommodating, communicative, and honest, all wrapped up in an infectiously positive personality. Whether you're looking to buy or sell, I absolutely recommend Devon Hunt.",
    name: "Joey Adams",
    type: "Buyer",
  },
  {
    title: "Motivated, energetic, thorough",
    desc: "My experience working with Devon could not have been more perfect. He is knowledgeable, motivated, energetic and thorough. I felt supported throughout the whole process, with my best interests and happiness always at the forefront of Devon's concerns. I could not recommend Devon more for all of your real estate needs!",
    name: "Melissa Martin",
    type: "Buyer",
  },
];
