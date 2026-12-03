import type { Fundraising, IndustryKey, NeedKey, TeamMember, TechKey } from "../types";

// Sample asks for the 16 demo products. They are made up for the demo: real teams fill this in themselves.
export const SAMPLE_NEEDS: Record<string, { needs: NeedKey[]; fundraising?: Fundraising }> = {
  "circadian-labs": { needs: ["mentorship", "network", "technical"], fundraising: { round: "Pre-seed", want: "both", amount: "$250K", use: "A first clinical study and a pilot site" } },
  "graphene-hall": { needs: ["technical", "customers"] },
  ontbi: { needs: ["mentorship", "network"] },
  falcon: { needs: ["customers", "network"] },
  "cns-immune": { needs: ["mentorship", "technical"] },
  "hf-digital-twins": { needs: ["network", "customers", "capital"], fundraising: { round: "Seed", want: "capital", amount: "$1M", use: "Hiring two engineers and a hospital pilot" } },
  "clinical-sentinel": { needs: ["customers", "network", "mentorship"], fundraising: { round: "Pre-seed", want: "mentorship" } },
  "cnt-solar": { needs: ["technical", "mentorship"] },
  "ai-compliance": { needs: ["customers", "mentorship"] },
  "viewport-shield": { needs: ["technical", "network"] },
  "continuous-lhmf": { needs: ["technical", "mentorship"] },
  "er-guide": { needs: ["network", "customers"] },
  kinema: { needs: ["customers", "mentorship", "capital"], fundraising: { round: "Pre-seed", want: "both", amount: "$400K", use: "A second clinic rollout" } },
  aisleadvisor: { needs: ["customers", "mentorship"] },
  "in-pixel": { needs: ["technical", "network"] },
  "fly-surgical": { needs: ["customers", "mentorship"] },
};

/** Every student has a LinkedIn mark (people sign in with it). The demo has no real profiles, so each link goes to the
 *  LinkedIn home page. Faculty advisors get none. */
export const withSampleLinks = (id: string, team: TeamMember[]): TeamMember[] => {
  let n = 0;
  return team.map((m) => {
    if (/Faculty|Professor/.test(m.role)) return m;
    const hobbies = SAMPLE_HOBBIES[id]?.[n++];
    return { ...m, linkedin: "https://www.linkedin.com/", ...(hobbies ? { hobbies } : {}) };
  });
};

/** MADE-UP sample text for the demo, in the team's voice. Real teams write their own in the product form. */
export const SAMPLE_WHY: Record<string, string> = {
  kinema: "Residents told us how much their feedback depends on who happens to be in the room. We want every trainee to get clear, honest feedback on every case, not only the lucky ones.",
  "circadian-labs": "A lot of patients who need sleep help cannot swallow pills, and the options for them have barely changed in years. We think a patch that works on a schedule can give them back their nights.",
  "clinical-sentinel": "Hospitals are about to let AI agents act inside the patient record. We want someone independent standing between what an agent decides and what lands in the chart.",
  "hf-digital-twins": "Heart failure patients are admitted again and again for problems that were visible weeks earlier. We want their doctors to see it coming without putting anything in the patient.",
  "graphene-hall": "The places where magnetic measurements matter most are often too hot, too cold or too small for today's sensors. We want researchers and robot builders to measure there too.",
  ontbi: "Two patients with the same brain injury can get very different care depending on the shift. We want the emergency team to have the same clear guidance every time.",
  falcon: "A small drone is most useful exactly when it cannot see, in smoke, fog or the dark. We want it to keep going without expensive radar or GPS.",
  "cns-immune": "Families living with neurodegeneration have very few options that change its course. We want to explore whether helping the brain clear waste can be one of them.",
  "cnt-solar": "Satellites are launching faster than good solar cells can be made for them. We think light, flexible carbon cells can close that gap.",
  "ai-compliance": "Creative teams want to use AI without losing track of where each asset came from. We want that record kept for them, so artists can focus on the work.",
  "viewport-shield": "Quantum computing time is precious and ordinary electrical noise wastes it. A simple shield that gives researchers more of it felt worth building.",
  "continuous-lhmf": "A heart changes between clinic visits, but doctors only get snapshots. We want them to see what happens in the weeks in between.",
  "er-guide": "Waiting in an emergency room without knowing what comes next is frightening. We want patients and families to always know where they stand.",
  aisleadvisor: "People often pick medicine off a shelf with no one to ask. We want a pharmacist's kind of advice to be there at that moment.",
  "in-pixel": "When the link to a drone is jammed, it should not simply go blind. We want the seeing to happen on the camera itself.",
  "fly-surgical": "Surgical robots can only learn from what they are shown, and good data is hard to get without risking patient privacy. We want to make it safe to share.",
};

/** MADE-UP sample hobbies, in the order of the students on each team (faculty are skipped). */
export const SAMPLE_HOBBIES: Record<string, string[]> = {
  kinema: ["Pickup basketball and cooking", "Long-distance running"],
  "circadian-labs": ["Hiking, baking sourdough", "Film photography"],
  "clinical-sentinel": ["Chess", "Cycling", "Board games"],
  "graphene-hall": ["Bouldering and chess puzzles"],
  ontbi: ["Swimming, true-crime podcasts"],
  falcon: ["Flying kites, tinkering with old radios"],
  "cns-immune": ["Gardening and piano"],
  "hf-digital-twins": ["Trail running and espresso"],
  "cnt-solar": ["Stargazing, road cycling"],
  "ai-compliance": ["Tabletop games, sketching"],
  "viewport-shield": ["Rock climbing, sewing"],
  "continuous-lhmf": ["Tennis and cooking for friends"],
  "er-guide": ["Yoga, volunteering at an animal shelter"],
  aisleadvisor: ["Farmers markets, board games"],
  "in-pixel": ["Photography", "Soccer on weekends"],
  "fly-surgical": ["Building mechanical keyboards, hiking"],
};

/** Technology and industry tags for the 16 demo products (made up from their one-line descriptions, for the demo). */
export const SAMPLE_TAGS: Record<string, { tech: TechKey[]; industries: IndustryKey[] }> = {
  "circadian-labs": { tech: ["hardware"], industries: ["healthcare", "pharma"] },
  "graphene-hall": { tech: ["hardware"], industries: ["technology"] },
  ontbi: { tech: ["software"], industries: ["healthcare"] },
  falcon: { tech: ["hardware"], industries: ["aerospace"] },
  "cns-immune": { tech: [], industries: ["pharma"] },
  "hf-digital-twins": { tech: ["software"], industries: ["healthcare"] },
  "clinical-sentinel": { tech: ["software"], industries: ["healthcare"] },
  "cnt-solar": { tech: ["hardware"], industries: ["energy", "aerospace"] },
  "ai-compliance": { tech: ["software"], industries: ["media"] },
  "viewport-shield": { tech: ["hardware"], industries: ["technology"] },
  "continuous-lhmf": { tech: ["software"], industries: ["healthcare"] },
  "er-guide": { tech: ["software"], industries: ["healthcare"] },
  kinema: { tech: ["software", "hardware"], industries: ["healthcare"] },
  aisleadvisor: { tech: ["software"], industries: ["commerce", "healthcare"] },
  "in-pixel": { tech: ["hardware"], industries: ["aerospace", "technology"] },
  "fly-surgical": { tech: ["software"], industries: ["healthcare"] },
};
