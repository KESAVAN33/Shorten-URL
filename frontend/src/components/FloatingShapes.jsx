import React from 'react';
import { motion } from 'framer-motion';

const FloatingShapes = () => {
    const shapes = [
        { type: 'circle', size: 80, x: '10%', y: '20%', duration: 15 },
        { type: 'square', size: 60, x: '80%', y: '10%', duration: 18 },
        { type: 'triangle', size: 100, x: '70%', y: '70%', duration: 20 },
        { type: 'circle', size: 120, x: '20%', y: '80%', duration: 25 },
        { type: 'square', size: 40, x: '50%', y: '50%', duration: 12 },
    ];

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {shapes.map((shape, i) => (
                <motion.div
                    key={i}
                    initial={{ x: shape.x, y: shape.y, opacity: 0 }}
                    animate={{
                        y: ['0%', '10%', '-10%', '0%'],
                        x: ['0%', '5%', '-5%', '0%'],
                        rotate: [0, 90, 180, 270, 360],
                        opacity: [0.04, 0.08, 0.04],
                    }}
                    transition={{
                        duration: shape.duration,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                    className="absolute border-2 border-black"
                    style={{
                        width: shape.size,
                        height: shape.size,
                        borderRadius: shape.type === 'circle' ? '50%' : '8px',
                        left: shape.x,
                        top: shape.y,
                    }}
                />
            ))}
        </div>
    );
};

export default FloatingShapes;
