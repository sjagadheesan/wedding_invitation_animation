import React from 'react';
import { ElderlyFamilyCharacter } from './ElderlyFamilyCharacter';
import { FemaleFamilyCharacter } from './FemaleFamilyCharacter';
import { YoungFamilyCharacter } from './YoungFamilyCharacter';

export const FamilyCharacters: React.FC = () => {
  return (
    <>
      {/* Back-Row Elderly Male Family Members */}
      <svg
        viewBox="0 0 360 640"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g className="fam-back-elders">
          <ElderlyFamilyCharacter x={52} y={266} hasBeard={true} stoleSide="left" delay={0} />
          <ElderlyFamilyCharacter
            x={308}
            y={266}
            hasBeard={false}
            stoleSide="right"
            hairTone="#d3d0cb"
            delay={0.4}
          />
        </g>
      </svg>

      {/* Side-Row Female Family Members & Foreground Younger Family Members */}
      <svg
        viewBox="0 0 360 640"
        className="pointer-events-none absolute inset-0 z-30 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g className="fam-left-women">
          <FemaleFamilyCharacter
            x={34}
            y={338}
            sareeTop="#f78b3b"
            sareeBottom="#bf4612"
            palluSide="left"
            hasJasmine={true}
            delay={0.1}
          />
          <FemaleFamilyCharacter
            x={76}
            y={356}
            sareeTop="#a354d4"
            sareeBottom="#5b2080"
            palluSide="left"
            hasJasmine={false}
            scale={0.96}
            delay={0.35}
          />
        </g>

        <g className="fam-right-women">
          <FemaleFamilyCharacter
            x={284}
            y={356}
            sareeTop="#eb6491"
            sareeBottom="#a32752"
            palluSide="right"
            hasJasmine={false}
            scale={0.96}
            delay={0.2}
          />
          <FemaleFamilyCharacter
            x={326}
            y={338}
            sareeTop="#268f7f"
            sareeBottom="#14574d"
            palluSide="right"
            hasJasmine={true}
            delay={0.45}
          />
        </g>

        <g className="fam-front-kids">
          <YoungFamilyCharacter variant="boy" x={108} y={452} delay={0.15} />
          <YoungFamilyCharacter variant="girl" x={252} y={458} delay={0.35} />
        </g>
      </svg>
    </>
  );
};
