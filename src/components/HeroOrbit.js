import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

// Signature element: a literal "hub and spoke" network diagram —
// the Galexmart hub at the centre, connected to its four platforms.
// Lines draw on load, nodes settle in with a short stagger.

const lineEase = [0.65, 0, 0.35, 1];

function Connector({ d, delay }) {
  return (
    <motion.path
      d={d}
      stroke="#D8DCEA"
      strokeWidth="2"
      strokeDasharray="6 6"
      fill="none"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.9, delay, ease: lineEase }}
    />
  );
}

function NodeIcon({ id }) {
  const stroke = '#FF3E8D';
  const common = { stroke, strokeWidth: 1.8, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (id) {
    case 'customer':
      return (
        <g {...common}>
          <path d="M6 8h12l-1 11H7L6 8z" />
          <path d="M9 8a3 3 0 0 1 6 0" />
        </g>
      );
    case 'seller':
      return (
        <g {...common}>
          <path d="M4 9l1.5-4h13L20 9" />
          <path d="M4 9h16v9H4V9z" />
          <path d="M9 13a2 2 0 0 0 4 0" />
        </g>
      );
    case 'delivery':
      return (
        <g {...common}>
          <circle cx="6.5" cy="17.5" r="2.5" />
          <circle cx="17.5" cy="17.5" r="2.5" />
          <path d="M6.5 17.5h6l3-7h3" />
          <path d="M9 10.5h4l1.5 4" />
        </g>
      );
    case 'services':
      return (
        <g {...common}>
          <path d="M14.5 6.5 18 10l-2 2-3.5-3.5" />
          <path d="M9.5 11.5 4 17l1.5 1.5L11 13" />
          <circle cx="16" cy="8" r="2" />
        </g>
      );
    default:
      return null;
  }
}

const nodeLabels = {
  customer: { label: { en: 'Customer', hi: 'कस्टमर' }, sub: { en: 'App', hi: 'ऐप' } },
  seller: { label: { en: 'Seller', hi: 'सेलर' }, sub: { en: 'Partner', hi: 'पार्टनर' } },
  delivery: { label: { en: 'Delivery', hi: 'डिलीवरी' }, sub: { en: 'Partner', hi: 'पार्टनर' } },
  services: { label: { en: 'Local', hi: 'लोकल' }, sub: { en: 'Services', hi: 'सर्विसेज़' } },
};

const nodes = [
  { id: 'customer', x: 320, y: 56, anchorX: 320, anchorY: 96 },
  { id: 'seller', x: 564, y: 264, anchorX: 524, anchorY: 264 },
  { id: 'delivery', x: 320, y: 472, anchorX: 320, anchorY: 432 },
  { id: 'services', x: 76, y: 264, anchorX: 116, anchorY: 264 },
];

const center = { x: 320, y: 264 };

export default function HeroOrbit() {
  const { lang } = useLanguage();
  return (
    <div className="relative w-full max-w-[620px] mx-auto select-none">
      <svg
        viewBox="0 0 640 528"
        className="w-full h-auto"
        role="img"
        aria-label="Diagram showing the Galexmart hub connected to the Customer, Seller, Delivery and Local Services platforms"
      >
        {/* connectors */}
        <Connector d={`M${center.x} ${center.y - 56} V${nodes[0].anchorY}`} delay={0.35} />
        <Connector d={`M${center.x + 56} ${center.y} H${nodes[1].anchorX}`} delay={0.45} />
        <Connector d={`M${center.x} ${center.y + 56} V${nodes[2].anchorY}`} delay={0.55} />
        <Connector d={`M${center.x - 56} ${center.y} H${nodes[3].anchorX}`} delay={0.65} />

        {/* decorative floating dots */}
        <g className="text-line">
          <circle cx="120" cy="80" r="3" fill="#FF3E8D" opacity="0.35" className="animate-float" />
          <circle cx="540" cy="430" r="4" fill="#0E1525" opacity="0.12" className="animate-floatSlow" />
          <circle cx="470" cy="90" r="2.5" fill="#FF3E8D" opacity="0.3" className="animate-floatSlow" />
          <circle cx="100" cy="440" r="3" fill="#0E1525" opacity="0.12" className="animate-float" />
        </g>

        {/* central hub */}
        <motion.g
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <path
            d={`M${center.x} ${center.y - 56} L${center.x + 48} ${center.y - 28} L${center.x + 48} ${center.y + 28} L${center.x} ${center.y + 56} L${center.x - 48} ${center.y + 28} L${center.x - 48} ${center.y - 28} Z`}
            fill="#0E1525"
          />
          <circle cx={center.x} cy={center.y} r="9" fill="#FF3E8D" />
          <text
            x={center.x}
            y={center.y + 78}
            textAnchor="middle"
            className="font-mono"
            fontSize="11"
            letterSpacing="2"
            fill="#41506E"
          >
            GALEXMART HUB
          </text>
        </motion.g>

        {/* satellite nodes */}
        {nodes.map((n, i) => (
          <motion.g
            key={n.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <rect
              x={n.x - 58}
              y={n.y - 34}
              width="116"
              height="68"
              rx="16"
              fill="#FFFFFF"
              stroke="#E3E6F0"
              strokeWidth="1.5"
            />
            <g transform={`translate(${n.x - 11}, ${n.y - 30})`}>
              <NodeIcon id={n.id} />
            </g>
            <text x={n.x} y={n.y + 17} textAnchor="middle" className="font-display" fontSize="13" fontWeight="600" fill="#0E1525">
              {nodeLabels[n.id].label[lang]}
            </text>
            <text x={n.x} y={n.y + 31} textAnchor="middle" className="font-mono" fontSize="9" letterSpacing="1.5" fill="#9AA3B8">
              {nodeLabels[n.id].sub[lang].toUpperCase()}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
