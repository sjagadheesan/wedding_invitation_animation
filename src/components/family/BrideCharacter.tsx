import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import coupleBaseImg from '../../assets/illustrations/couple-wedding-base.jpg';
import { weddingConfig } from '../../config/weddingConfig';

export const BrideCharacter: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="fam-bride-center absolute inset-0 z-20"
      animate={
        prefersReducedMotion
          ? undefined
          : { y: [0, -2.5, 0], scale: [1, 1.008, 1] }
      }
      transition={{ duration: 4.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        WebkitMaskImage:
          'radial-gradient(ellipse 22% 43% at 62% 56%, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)',
        maskImage:
          'radial-gradient(ellipse 22% 43% at 62% 56%, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)',
      }}
    >
      <img
        src={coupleBaseImg}
        alt={`${weddingConfig.bride.name} in red bridal saree and gold jewellery`}
        className="h-full w-full object-cover object-center select-none"
        draggable={false}
      />
    </motion.div>
  );
};
