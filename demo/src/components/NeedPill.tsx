import { needIcon, needLabel } from "../data/profile";
import type { NeedKey } from "../types";
import { Icon, type IconName } from "./Icon";

// One pill for "what a team is looking for", used on the card and in the detail sheet so they match. A need the viewer
// said they can help with ("matched") gets a light blue fill; the others are white. Both have a soft blue outline.
export function NeedPill({ need, matched }: { need: NeedKey; matched: boolean }) {
  return (
    <li
      className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.88rem] font-semibold text-navy ring-1 ${
        matched ? "bg-royal/10 ring-royal/40" : "bg-white ring-royal/25"
      }`}
    >
      <Icon name={needIcon(need) as IconName} className="size-4 text-royal" />
      {needLabel(need)}
    </li>
  );
}
