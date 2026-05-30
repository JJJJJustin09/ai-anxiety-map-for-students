import { type ResultType } from "@/lib/quiz-data";

export interface MascotMeta {
  displayName: string;
  caption: string;
  alt: string;
  accent: string;
  accentSoft: string;
}

export const MASCOT_META: Record<ResultType, MascotMeta> = {
  update: {
    displayName: "Ping Panic Pika",
    caption:
      "You are not behind. You are just getting pinged by the whole internet at once.",
    alt: "A dizzy student mascot surrounded by pop-up update bubbles and alert dots while trying to run forward.",
    accent: "#2f86d4",
    accentSoft: "#e8f4ff",
  },
  job: {
    displayName: "Seat Guard Nia",
    caption:
      "Holding the laptop tight while side-eyeing the robot is a valid emotional strategy.",
    alt: "A worried student mascot hugging a laptop and glancing nervously at a nearby cute robot.",
    accent: "#de8a3a",
    accentSoft: "#fff4e8",
  },
  skill: {
    displayName: "Value Scout Mino",
    caption:
      "When your hard-earned skills feel discounted, Mino raises a gentle protest.",
    alt: "A confused student mascot holding a drooping certificate and study tools, wondering if their effort still matters.",
    accent: "#43a37a",
    accentSoft: "#ebf9f1",
  },
  dependency: {
    displayName: "Buddy Tug Taro",
    caption:
      "One hand says 'I can do this'; the other still reaches for one tiny AI hint.",
    alt: "A conflicted student mascot pulled between independent study notes and a glowing AI helper orb.",
    accent: "#df6d86",
    accentSoft: "#fff0f4",
  },
  future: {
    displayName: "Crossroad Kiwi",
    caption:
      "Not lost, just at a noisy crossroads with too many arrows and not enough certainty.",
    alt: "A thoughtful student mascot standing at a crossroads with arrows, map, and compass while choosing a direction.",
    accent: "#5f7de6",
    accentSoft: "#eef1ff",
  },
  balanced: {
    displayName: "Steady Orbit Lio",
    caption:
      "Calm, curious, and grounded. You are using AI without losing your own thinking.",
    alt: "A relaxed student mascot with organized notes and a calm smile, showing balanced AI awareness.",
    accent: "#2f9b8f",
    accentSoft: "#eafaf7",
  },
};
