import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import coupleBaseImg from '../../assets/illustrations/couple-wedding-base.jpg';
import { weddingConfig } from '../../config/weddingConfig';

export const GroomCharacter: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="fam-groom-center absolute inset-0 z-20"
      animate={
        prefersReducedMotion
          ? undefined
          : { y: [0, -2, 0], scale: [1, 1.006, 1] }
      }
      transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        WebkitMaskImage:
          'radial-gradient(ellipse 20% 42% at 37% 55%, rgba(0,0,0,1) 66%, rgba(0,0,0,0) 100%)',
        maskImage:
          'radial-gradient(ellipse 20% 42% at 37% 55%, rgba(0,0,0,1) 66%, rgba(0,0,0,0) 100%)',
      }}
    >
      <img
        src={coupleBaseImg}
        alt={`${weddingConfig.groom.name} in ivory sherwani and turban`}
        className="h-full w-full object-cover object-center select-none"
        draggable={false}
      />
    </motion.div>
  );
};
