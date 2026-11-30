export type Direction = "health" | "software" | "hardware";
export type Persona = "external" | "team" | "admin";
export type Provider = "duke_netid" | "linkedin" | "google";
export type ListingStatus = "draft" | "live" | "archived";
export type Stage = "Early research" | "Prototype" | "Validating";
export type DimensionKey = "problem" | "market" | "edge" | "readiness" | "revenue";
/** What a viewer offers a team. The same five options as a team's needs. */
export type ReactionKey = NeedKey;
/** What a team asks for, and (matched against expertise) what a mentor can give. */
export type NeedKey = "mentorship" | "network" | "technical" | "customers" | "capital";
/** What a person can offer. The same list as what a team asks for, so a match is a direct match. */
export type ExpertiseKey = NeedKey;
/** What a product is built from. A different question from the industry it serves. */
export type TechKey = "software" | "hardware";
/** The industry a product serves. */
export type IndustryKey = "healthcare" | "pharma" | "energy" | "aerospace" | "media" | "commerce" | "finance" | "technology";
export type RoleKey = "alum" | "investor";

/** Who the viewer is, set in onboarding and editable under Me. Name and LinkedIn come from signing in. */
export interface Profile {
  done: boolean;
  roles: RoleKey[];
  expertise: ExpertiseKey[];
  tech: TechKey[];
  industries: IndustryKey[];
}

export interface Fundraising {
  round: string;
  /** What the team is looking for from this round. */
  want: "capital" | "mentorship" | "both";
  amount?: string;
  use?: string;
}
export type SkipReason = "not_my_area" | "too_early" | "unclear_need" | "small_market";
export type FeedbackStatus = "new" | "noted" | "planned" | "not_now";

export interface MarketStat {
  label: string;
  value: string;
  note: string;
}

/** Which parts of the overview a team changed in its latest update, so they can be marked for people who saw the old one. */
export type ChangedField = "name" | "tagline" | "pitchProblem" | "pitchSolution";
export interface UpdateChanges {
  fields: ChangedField[];
  /** The new or reworded points, by section (matched by their text). */
  items: Partial<Record<"edge" | "traction" | "next", string[]>>;
}

export interface UpdateSummary {
  headline: string;
  points: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  /** Shown instead of a surname: teams stay anonymous until they have agreed to be named. */
  year?: string;
  /** Optional photo of this person, as a data URL. Placeholder avatar when empty. */
  photo?: string;
  linkedin?: string;
  /** One line on their background, and one on why they are the right person for this problem. */
  background?: string;
  why?: string;
  /** What they like doing outside the project, in a few words. */
  hobbies?: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  pitchProblem: string;
  pitchSolution: string;
  category: Direction;
  stage: Stage;
  ip: string;
  summary: string;
  problems: string[];
  solution: string[];
  edge: string[];
  market: MarketStat[];
  traction: string[];
  next: string[];
  /** What the team wants help with. */
  needs?: NeedKey[];
  /** In the team's own words: why they are building this. */
  whyWeBuild?: string;
  tech?: TechKey[];
  industries?: IndustryKey[];
  fundraising?: Fundraising;
  website?: string;
  team: TeamMember[];
  daysSinceUpdate: number;
  /** Bumps each time the team posts an update; version 1 is the original listing. */
  version?: number;
  updateNote?: string;
  /** What changed in the latest update, written for investors who saw an earlier version. */
  updateSummary?: UpdateSummary;
  /** The parts of the overview that the latest update changed (for marking them). */
  updateChanges?: UpdateChanges;
  /** Data URL of the team photo, or empty until the team uploads one. */
  teamPhoto?: string;
  /** A picture of the product in use (a screenshot or demo photo), shown at the top of the detail sheet. */
  demoPhoto?: string;
  deckName?: string;
  status: ListingStatus;
  ownerIds?: string[];
  uploadedBy?: { name: string; at: string };
  /** While in the future, CFCI is featuring this venture at the top of Browse. */
  featuredUntil?: string;
}

export interface Session {
  persona: Persona;
  provider: Provider;
  userId: string;
  name: string;
  email: string;
  roleLabel: string;
}

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
}

export type ConnectionStatus = "pending" | "accepted" | "declined";

export interface Connection {
  id: string;
  productId: string;
  fromName: string;
  fromRole: string;
  fromEmail: string;
  message: string;
  status: ConnectionStatus;
  at: string;
}

export interface SwipeRecord {
  productId: string;
  direction: "left" | "right";
  reason?: SkipReason;
  revisit: boolean;
  /** The product version the viewer saw, so interest can be compared before and after an update. */
  version?: number;
  at: string;
  /** Passed on a second time, after it came round again: it stays under Not interested and is not shown again unless the team updates it. */
  final?: boolean;
  /** What this swipe replaced, so Undo can put the venture back where it was (a venture that came round again). */
  prev?: { swipe: Omit<SwipeRecord, "prev">; seen?: number };
}

export interface Evaluation {
  id: string;
  productId: string;
  viewerLabel: string;
  viewerName?: string;
  ratings: Partial<Record<DimensionKey, number>>;
  notes: Partial<Record<DimensionKey, string>>;
  unsure?: Partial<Record<DimensionKey, boolean>>;
  reactions: Record<ReactionKey, boolean>;
  introNote: string;
  comment: string;
  /** Saved automatically but not submitted yet. Teams and CFCI still see it, marked as partial. */
  partial?: boolean;
  /** The product version this take was written against. Older than the product means the team has updated since. */
  version?: number;
  /** The viewer's scores from the version before, kept so they can see them next to the new ones. */
  last?: {
    version: number;
    ratings: Partial<Record<DimensionKey, number>>;
    unsure: Partial<Record<DimensionKey, boolean>>;
    notes: Partial<Record<DimensionKey, string>>;
  };
  at: string;
}

export interface ChangeEntry {
  id: string;
  productId: string;
  note: string;
  by: string;
  at: string;
}

export interface ShareList {
  id: string;
  name: string;
  note: string;
  productIds: string[];
  recipients?: string;
  createdAt: string;
}

export type EvaluationDraft = Pick<
  Evaluation,
  "ratings" | "unsure" | "notes" | "reactions" | "introNote" | "comment"
>;
