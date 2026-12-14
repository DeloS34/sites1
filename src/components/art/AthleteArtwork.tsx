"use client";

import type { Athlete } from "@/data/types";

// Portraits are hosted on Wikimedia Commons. Keep the athlete-to-image mapping
// explicit so a card can never display another athlete's photograph.
const ATHLETE_PHOTOS: Record<string, string> = {
  "arnold-schwarzenegger": "https://commons.wikimedia.org/wiki/Special:FilePath/Arnold_Schwarzenegger_1974.jpg",
  "ronnie-coleman": "https://commons.wikimedia.org/wiki/Special:FilePath/Ronnie_Coleman_Invited_Guest.jpg",
  "jay-cutler": "https://commons.wikimedia.org/wiki/Special:FilePath/Jay_Cutler_bodybuilder_2008-crop.jpg",
  "dorian-yates": "https://commons.wikimedia.org/wiki/Special:FilePath/Dorian_yates.png",
  "frank-zane": "https://commons.wikimedia.org/wiki/Special:FilePath/Frank_Zane_2011_Shankbone.JPG",
  "chris-bumstead": "https://commons.wikimedia.org/wiki/Special:FilePath/Chris_Bumstead_on_Gymshark.jpg",
  "mike-mentzer": "https://commons.wikimedia.org/wiki/Special:FilePath/Mike_Mentzer.jpg",
  "david-laid": "https://commons.wikimedia.org/wiki/Special:FilePath/David_Laid_Gymshark_video_2022_01_%28cropped%29.jpg",
  "sam-sulek": "https://commons.wikimedia.org/wiki/Special:FilePath/Sam_sulek.jpg",
  "franco-columbu": "https://commons.wikimedia.org/wiki/Special:FilePath/Franco_Columbu_Sardegna_anni_70.jpg",
  "serge-nubret": "https://commons.wikimedia.org/wiki/Special:FilePath/Serge_Nubret.jpg",
  "lou-ferrigno": "https://commons.wikimedia.org/wiki/Special:FilePath/Ferrigno%2C_Lou_%282007%29.jpg",
  "flex-wheeler": "https://commons.wikimedia.org/wiki/Special:FilePath/Flex_Kenny_Wheeler_interview_for_lifetime_achievement_award_%2852756156088%29_%28cropped%29.jpg",
  "dexter-jackson": "https://commons.wikimedia.org/wiki/Special:FilePath/Dexter_Jackson_IFBB_2008_Australia_3.jpg",
  "mike-ohearn": "https://commons.wikimedia.org/wiki/Special:FilePath/Mike_O%27Hearn_%28cropped%29.jpg",
};

export function AthleteArtwork({ athlete }: { athlete: Athlete }) {
  const photo = ATHLETE_PHOTOS[athlete.id];

  if (!photo) {
    return (
      <div
        className="flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_at_50%_35%,#5a5149_0%,#252321_48%,#101010_100%)]"
        role="img"
        aria-label={`Portrait unavailable for ${athlete.name}`}
      >
        <span className="font-display text-7xl text-bone/20" aria-hidden="true">
          {athlete.monogram}
        </span>
      </div>
    );
  }

  return (
    <img
      src={photo}
      alt={`${athlete.name} — bodybuilder portrait`}
      className="h-full w-full object-cover object-top"
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
    />
  );
}
