import { homeLab } from '../data/profile';

type BoxProps = { x: number; y: number; w: number; h: number; label: string; sub?: string; tone?: 'wan' | 'core' | 'edge' | 'vlan' | 'sec' };

const tones = {
  wan: { stroke: '#3d5afe', fill: 'rgba(61,90,254,0.12)', text: '#c7d2fe' },
  core: { stroke: '#22d3ee', fill: 'rgba(34,211,238,0.10)', text: '#ffffff' },
  edge: { stroke: '#334155', fill: '#0b1220', text: '#e2e8f0' },
  vlan: { stroke: '#34d399', fill: 'rgba(52,211,153,0.08)', text: '#a7f3d0' },
  sec: { stroke: '#f59e0b', fill: 'rgba(245,158,11,0.10)', text: '#fde68a' },
};

const Box = ({ x, y, w, h, label, sub, tone = 'edge' }: BoxProps) => {
  const t = tones[tone];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={t.fill} stroke={t.stroke} strokeWidth={1.5} />
      <text x={x + w / 2} y={sub ? y + h / 2 - 3 : y + h / 2 + 4.5} textAnchor="middle" fill={t.text} fontSize={13} fontWeight={600}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" fill="#94a3b8" fontSize={11}>
          {sub}
        </text>
      )}
    </g>
  );
};

/** Topology of the home network & mini data center described in the CV. */
const NetworkDiagram = () => {
  const links = [
    // WAN -> router
    { d: 'M190 66 V88 H285 V110', c: '#3d5afe' },
    { d: 'M450 66 V88 H355 V110', c: '#3d5afe' },
    // router -> switch / AP
    { d: 'M300 166 V188 H240 V210', c: '#22d3ee' },
    { d: 'M340 166 V188 H510 V210', c: '#22d3ee' },
    // switch / AP -> VLANs
    { d: 'M220 256 V278 H115 V300', c: '#34d399' },
    { d: 'M260 256 V278 H285 V300', c: '#34d399' },
    { d: 'M510 256 V300', c: '#34d399' },
    // Proxmox host -> Wazuh VM
    { d: 'M285 346 V380', c: '#f59e0b' },
  ];

  return (
    <svg
      viewBox="0 0 630 430"
      className="h-auto w-full font-mono"
      role="img"
      aria-label="Home network diagram: two ISPs feed a dual-WAN router with failover and QoS inside a data cabinet, which connects to switches and an access point serving segmented VLANs and a Proxmox VE host that runs a Wazuh SIEM virtual machine."
    >
      {/* data cabinet outline */}
      <rect x={136} y={96} width={298} height={174} rx={12} fill="none" stroke="#475569" strokeDasharray="4 5" />
      <text x={424} y={262} textAnchor="end" fill="#64748b" fontSize={10} letterSpacing={1.5}>DATA CABINET</text>

      {links.map((l) => (
        <g key={l.d}>
          <path d={l.d} fill="none" stroke={l.c} strokeOpacity={0.35} strokeWidth={2} />
          <path d={l.d} fill="none" stroke={l.c} strokeWidth={2} className="flow" />
        </g>
      ))}

      <Box x={120} y={20} w={140} h={46} label={homeLab.wan[0]} tone="wan" />
      <Box x={380} y={20} w={140} h={46} label={homeLab.wan[1]} tone="wan" />
      <Box x={220} y={110} w={200} h={56} label={homeLab.router.name} sub={homeLab.router.note} tone="core" />
      <Box x={150} y={210} w={180} h={46} label={homeLab.switch} />
      <Box x={440} y={210} w={140} h={46} label={homeLab.ap} />
      <Box x={40} y={300} w={150} h={40} label={homeLab.vlans[0]} tone="vlan" />
      <Box x={210} y={300} w={150} h={46} label={homeLab.server.name} sub={homeLab.server.note} tone="core" />
      <Box x={440} y={300} w={150} h={40} label={homeLab.vlans[1]} tone="vlan" />
      <Box x={200} y={380} w={170} h={46} label={homeLab.siem.name} sub={homeLab.siem.note} tone="sec" />
    </svg>
  );
};

export default NetworkDiagram;
