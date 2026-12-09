import { FEATURED_TOWNS } from "@/app/(public)/areas/_constants/areas.constants";

/**
 * Long-form content for the featured towns' landing pages. The one-line
 * blurb lives with the rest of the town data in areas.constants; this is
 * everything a /[slug]-realtor page adds on top of it.
 */
export type TownGuide = {
  living: string;
  homes: string[];
  commute: string;
  /** Neighboring towns Devon also serves. Linked when they have a page. */
  nearby: string[];
};

const TOWN_GUIDES: Record<string, TownGuide> = {
  marblehead: {
    living:
      "Marblehead sits on a rocky peninsula north of Boston, built around one of the busiest recreational harbors in New England. Old Town's narrow streets are lined with 18th-century homes, and Devereux Beach, Crocker Park, and Chandler Hovey Park keep life outdoors well past summer.",
    homes: [
      "Antique colonials and capes in Old Town",
      "Waterfront and water-view homes, including on Marblehead Neck",
      "Colonials, capes, and mid-century homes in the neighborhoods beyond Old Town",
      "A limited supply of condos and townhouses",
    ],
    commute:
      "There's no train station in town. Most commuters drive to the Swampscott or Salem commuter rail stations, or drive into Boston.",
    nearby: ["Swampscott", "Salem"],
  },
  framingham: {
    living:
      "Framingham became a city in 2018 and is the largest community in MetroWest, about 20 miles west of Boston. It's home to Framingham State University, Callahan State Park, Farm Pond, and the Cochituate Rail Trail, and its downtown has been adding apartments and restaurants.",
    homes: [
      "Capes, ranches, and split-levels from the postwar building boom",
      "Larger colonials on the north side, around Nobscot and Saxonville",
      "Two- and three-family homes near downtown",
      "Condos and townhouses, many close to Route 9 and the Mass Pike",
    ],
    commute:
      "Framingham's downtown station on the Framingham/Worcester commuter rail line runs to Back Bay and South Station, and the Mass Pike and Route 9 both cross the city.",
    nearby: ["Natick", "Ashland", "Sudbury", "Southborough"],
  },
  natick: {
    living:
      "Natick is a MetroWest town about 17 miles west of Boston, with a walkable center around the Common, the Natick Mall on Route 9, Lake Cochituate, and the Boston Marathon route running straight through town.",
    homes: [
      "Victorians and colonials near Natick Center and in South Natick",
      "Capes, ranches, and split-levels in the neighborhoods off Routes 27 and 135",
      "New construction, often replacing older homes",
      "Condos and townhouses near Route 9 and the town center",
    ],
    commute:
      "Natick Center and West Natick both have stops on the Framingham/Worcester commuter rail line to Back Bay and South Station, and the Mass Pike runs along the north side of town.",
    nearby: ["Framingham", "Wellesley", "Wayland", "Sherborn"],
  },
  taunton: {
    living:
      "Taunton is a city in southeastern Massachusetts known as the Silver City for its history of silversmithing. Life centers on Taunton Green downtown and the Taunton River, with Route 24, Route 140, and I-495 all close by.",
    homes: [
      "Victorians and older colonials near Taunton Green",
      "Two- and three-family homes, popular with owner-occupants and investors",
      "Ranches, capes, and colonials in the outer neighborhoods",
      "Newer subdivisions and condo communities",
    ],
    commute:
      "South Coast Rail, which opened in 2025, added commuter rail stops at Taunton Depot and East Taunton with trains to South Station. Route 24 and I-495 make the drive to Boston, Providence, and the South Coast straightforward.",
    nearby: ["Raynham", "Norton", "Berkley", "Lakeville"],
  },
  swampscott: {
    living:
      "Swampscott sits between Lynn and Marblehead with a long run of public beaches, from King's Beach to Phillips Beach, and a compact town center along Humphrey Street. Buyers come for the combination of ocean access and a train into Boston.",
    homes: [
      "Colonials and Victorians on tree-lined side streets",
      "Water-view and oceanfront homes along the shore",
      "Condos and two-families closer to the Lynn line",
    ],
    commute:
      "Swampscott's commuter rail station on the Newburyport/Rockport Line reaches North Station in about half an hour.",
    nearby: ["Marblehead", "Lynn", "Salem"],
  },
  salem: {
    living:
      "Salem is a small city with a busy downtown, the Peabody Essex Museum, Salem State University, and a waterfront that runs from Pickering Wharf to Salem Willows. Its historic districts, including the McIntire district around Chestnut Street, hold some of the best-preserved Federal-era architecture in the country.",
    homes: [
      "Federal-era and Georgian homes in the historic districts",
      "Condos in converted historic buildings downtown",
      "Two- and three-family homes popular with owner-occupants and investors",
      "Single-family homes in the neighborhoods away from downtown",
    ],
    commute:
      "Salem's commuter rail station reaches North Station in about half an hour, and a seasonal ferry runs between Salem and downtown Boston.",
    nearby: ["Marblehead", "Beverly", "Peabody", "Swampscott"],
  },
  beverly: {
    living:
      "Beverly runs from a downtown on Cabot Street and the neighborhoods around the harbor to the large estates of Prides Crossing and Beverly Farms. It's home to Endicott College and Montserrat College of Art, and its downtown has a growing restaurant scene.",
    homes: [
      "Antique and colonial homes near downtown and the Cove",
      "Larger single-family and estate properties in Beverly Farms and Prides Crossing",
      "Ranches, capes, and colonials in North Beverly and Centerville",
      "Condos and multifamilies closer to downtown",
    ],
    commute:
      "Beverly has several commuter rail stops, including Beverly Depot downtown, with trains to North Station in roughly 35 minutes.",
    nearby: ["Salem", "Danvers", "Wenham"],
  },
  lynn: {
    living:
      "Lynn is the largest city on the North Shore, with a long oceanfront along Lynn Shore Drive and more than 2,000 acres of trails and woods in Lynn Woods. Downtown has seen a wave of new residential construction in recent years.",
    homes: [
      "Two- and three-family homes, often a first purchase for owner-occupants",
      "Oceanfront and water-view homes along Lynn Shore Drive and in the Diamond District",
      "Single-family homes in neighborhoods like Wyoma and the Highlands",
      "Condos downtown and near the shore",
    ],
    commute:
      "Lynn's commuter rail station reaches North Station in about 20 minutes.",
    nearby: ["Swampscott", "Salem", "Peabody", "Nahant", "Saugus"],
  },
  peabody: {
    living:
      "Peabody is a practical, well-located city with quick access to Route 1, Route 128, and I-95, plus the Northshore Mall, Brooksby Farm, and the Independence Greenway trail.",
    homes: [
      "Capes, ranches, and colonials in West Peabody and South Peabody",
      "Two-families and smaller homes closer to downtown",
      "Condos and townhouse communities",
    ],
    commute:
      "Peabody has no commuter rail station, so most residents drive. Salem's station is a short drive away, and Route 1, Route 128, and I-95 all run through the city.",
    nearby: ["Salem", "Danvers", "Lynn", "Lynnfield"],
  },
  danvers: {
    living:
      "Danvers is a suburban town where Route 1, Route 114, Route 128, and I-95 meet, with a walkable downtown square, Endicott Park, and the Danvers Rail Trail.",
    homes: [
      "Colonials and capes on quiet residential streets",
      "Newer construction and townhouse communities",
      "Condos close to the main routes",
    ],
    commute:
      "Danvers has no commuter rail station. Most residents drive, with quick access to Route 1, Route 128, and I-95; Beverly and Salem have the nearest train stations.",
    nearby: ["Beverly", "Peabody", "Salem", "Middleton", "Topsfield"],
  },
  melrose: {
    living:
      "Melrose is a small city just north of Boston with a walkable Main Street, a busy calendar of downtown events, and the Middlesex Fells Reservation along its western edge.",
    homes: [
      "Victorians and colonials, many on the East Side and in the Highlands",
      "Smaller single-family homes and two-families",
      "Condos near downtown and the train",
    ],
    commute:
      "Melrose has three commuter rail stops on the Haverhill Line, about 15 minutes from North Station, and the Orange Line's Oak Grove station is just over the Malden line.",
    nearby: ["Malden", "Wakefield", "Stoneham", "Saugus"],
  },
};

export const townPath = (slug: string) => `/${slug}-realtor`;

/** Featured towns that have a guide, in the order the areas page lists them. */
export const TOWN_PAGES = FEATURED_TOWNS.flatMap((town) => {
  const guide = TOWN_GUIDES[town.slug];
  return guide ? [{ ...town, guide, path: townPath(town.slug) }] : [];
});

export type TownPage = (typeof TOWN_PAGES)[number];

export const findTownPage = (param: string) =>
  TOWN_PAGES.find((town) => `${town.slug}-realtor` === param);
