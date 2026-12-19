// One Line: The Worst Advice You Ever Actually Followed
//
// Candidates considered (judge: on-subject > funny/wince > specific advice
// + hint of damage > fresh angle > punch in few words):
//  1. Excel bluff -> unpaid macro guy for 40 people. Relatable, but a trope.
//  2. Reply-all -> CEO learns my opinion of his yacht. Strong wince, common.
//  3. Dad: never pay a plumber -> three flooded floors, $4,800. Visual.
//  4. Act like you belong -> toasted the wrong wedding, in the album forever.
//     Freshest angle, permanent damage, clean setup/payoff. Leading pick.
//  5. Nobody reads the appendix -> client read the budget aloud. Great
//     rhythm, narrower audience.
//  6. Cut your own hair -> passport photo vs garden shears. Funny, low stakes.
//  7. Sleep on it -> job offer expired overnight. Ironic but flat.
//  8. Never apologize first -> she married my best man. Bitter, not a laugh.
//  9. Just click agree -> timeshare outlived two relationships. Vague cost.
// 10. Confidence is 90% -> winged the parachute packing. Dead-narrator flaw.
//
// Revision 1: candidate 1 loses on freshness; switch to candidate 4, the
// wrong-wedding line. Advice quoted up front keeps it unmistakably
// on-subject, and the album makes the damage permanent, not momentary.
// Revision 2 (final): tighten for punch -- "questions" over "will question",
// "toasted" over "gave a toast at", and "family album" to sharpen the cost.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "'Act like you belong and nobody questions you.' I toasted the wrong wedding; I'm in their family album forever.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
