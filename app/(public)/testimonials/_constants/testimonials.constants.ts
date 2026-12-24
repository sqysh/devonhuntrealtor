export type Testimonial = {
  title: string;
  desc: string;
  name: string;
  type: string;
  /** Where the client bought or sold, from Devon (2026-12-23). */
  town: string;
  /** Optional headshot under /public; initials are shown without one. */
  img?: string;
};

/** Newest first. Quotes are as the clients wrote them. */
export const TESTIMONIALS: Testimonial[] = [
  {
    // From Devon's Zillow reviews (2/6/2025)
    title: "I would recommend his services in a heartbeat",
    desc: "Devon was incredibly professional and always eager to help Me find the right apartment. I would recommend his services to anybody who needs them in a heartbeat.",
    name: "Seth Mahoney",
    type: "Renter",
    town: "Swampscott",
  },
  {
    title: "Bought & Sold!",
    desc: "Devon was just awesome to work with. He was very dedicated and professional. He helped us buy and sell a house. We where worried the process was going to be long and painful. However Devon made it flow just right and now we are happily enjoying our new home and pool!",
    name: "Amanda Howell",
    type: "Seller & Buyer",
    // sold the Lynn multi-family, bought the new home in Foxboro
    town: "Lynn & Foxboro",
  },
  {
    title: "Several offers on our home within just a few days",
    desc: "Devon was such a pleasure to deal with when selling our home that we owned for over 30 years. He was always available if we had any questions, or concerns. He made the entire process go very smoothly and he was able to get us several offers on our home within just a few days. We highly recommend him to anyone looking to sell or buy a home!",
    name: "John & Laurie Barrows",
    type: "Seller",
    town: "Salem",
  },
  {
    title: "Knowledgeable, accommodating, communicative",
    desc: "Devon is everything one could hope to find in a great real estate agent. Knowledgeable, accommodating, communicative, and honest, all wrapped up in an infectiously positive personality. Whether you're looking to buy or sell, I absolutely recommend Devon Hunt.",
    name: "Joey Adams",
    type: "Buyer",
    town: "Lunenburg",
  },
  {
    title: "Motivated, energetic, thorough",
    desc: "My experience working with Devon could not have been more perfect. He is knowledgeable, motivated, energetic and thorough. I felt supported throughout the whole process, with my best interests and happiness always at the forefront of Devon's concerns. I could not recommend Devon more for all of your real estate needs!",
    name: "Melissa Martin",
    type: "Buyer",
    town: "Fitchburg",
  },
  {
    // From Devon's Zillow reviews (9/1/2022)
    title: "He made the whole process completely painless",
    desc: "Devon was absolutely fantastic to work with. He's very attentive, considerate, and communicative. As a first time buyer, he made the whole process completely painless for me. He connected me to a lender and lawyer who were both excellent and super helpful in facilitating the closing processes. Devon helped as both an advisor and an advocate, providing perspective on neighborhoods and real estate trends/history, as well as communicating and coordinating viewings with sellers. He's also a killer drummer and really sweet guy. I would very highly recommend working with Devon. Tell him Caleb says hi!",
    name: "Caleb Wheeler",
    type: "First-time buyer",
    town: "Salem",
  },
];
