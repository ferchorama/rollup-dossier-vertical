import type {ComponentType} from 'react';
import {
  BadgeDollarSign, CalendarClock, Cable, CheckCheck, Cpu, EyeOff, FileWarning, Handshake, Hourglass, Landmark,
  Lock, MapPin, Mic, Network, Scale, ScrollText, Search, Ship, TrendingDown, UserCheck, Users, PenLine,
} from 'lucide-react';
import available from '../data/bg-available.json';
import type {BeatId} from './beats';

type Icon = ComponentType<{size?: number; strokeWidth?: number; color?: string}>;

/**
 * Per beat: the photo of what is being said (first available id wins), where to frame it, and the
 * top-band chip (Lucide icon + a few words naming the place or subject). Photos are real downloads
 * recorded in 4 assets/backgrounds/manifest.json.
 */
export const PLAN: Record<BeatId, {bg: string[]; pos?: string; I: Icon; chip: string}> = {
  hook: {bg: ['jensen-huang-computex'], pos: '50% 30%', I: TrendingDown, chip: 'NASDAQ: NVDA'},
  clause: {bg: ['nvidia-hq'], I: Lock, chip: 'A CONFIDENTIAL CLAUSE'},
  deal: {bg: ['nvidia-hq'], I: Handshake, chip: 'NVIDIA + MELLANOX'},
  israel: {bg: ['mellanox-yokneam'], I: MapPin, chip: 'YOKNEAM, ISRAEL'},
  price: {bg: ['nvidia-hq'], I: BadgeDollarSign, chip: '$6.9 BILLION'},
  beijing: {bg: ['beijing'], I: MapPin, chip: 'BEIJING'},
  seven: {bg: ['samr-beijing', 'beijing'], I: ScrollText, chip: 'CHINA’S MARKET REGULATOR'},
  two: {bg: ['beijing', 'samr-beijing'], I: EyeOff, chip: 'NOT MADE PUBLIC'},
  congress: {bg: ['rayburn', 'us-capitol'], I: Landmark, chip: 'U.S. HOUSE · DEC 2'},
  quote: {bg: ['us-capitol', 'rayburn'], I: Mic, chip: 'NVIDIA’S LAWYER'},
  why: {bg: ['datacenter-racks'], I: Search, chip: 'WHY IT MATTERS'},
  slower: {bg: ['datacenter-racks'], I: Cpu, chip: 'EXPORT RULES'},
  chain: {bg: ['infiniband', 'datacenter-racks'], I: Network, chip: 'CHIPS, CHAINED'},
  deepseek: {bg: ['hangzhou', 'datacenter-racks'], I: MapPin, chip: 'DEEPSEEK · HANGZHOU'},
  infiniband: {bg: ['datacenter-racks', 'infiniband'], I: Cable, chip: 'INFINIBAND'},
  weird: {bg: ['rayburn', 'us-capitol'], I: Mic, chip: 'IN HIS WORDS'},
  agree: {bg: ['signing-pen', 'nvidia-hq'], I: PenLine, chip: 'SIGNED, 2020'},
  monday: {bg: ['nasdaq-marketsite'], I: CalendarClock, chip: 'MONDAY, DEC 7'},
  suit: {bg: ['delaware-chancery', 'nvidia-hq'], I: Scale, chip: 'DELAWARE CHANCERY'},
  rehired: {bg: ['nvidia-hq'], I: UserCheck, chip: 'CEO REINSTATED NOV 22'},
  taiwan: {bg: ['keelung-port', 'container-port'], I: MapPin, chip: 'KEELUNG, TAIWAN'},
  nine: {bg: ['keelung-port', 'container-port'], I: Users, chip: 'NINE CHARGED'},
  servers: {bg: ['container-port', 'server-tech'], I: Ship, chip: 'SMUGGLED TO CHINA'},
  slotkin: {bg: ['senate-dirksen', 'us-capitol'], I: Landmark, chip: 'U.S. SENATE'},
  tape: {bg: ['nasdaq-marketsite', 'stock-charts-monitor'], I: TrendingDown, chip: 'MONDAY’S CLOSE'},
  filing: {bg: ['sec-hq', 'nvidia-hq'], I: FileWarning, chip: 'SEC · LATE FILING'},
  calm: {bg: ['stock-charts-monitor', 'nasdaq-marketsite'], I: CheckCheck, chip: 'NOT EVERYONE'},
  ag: {bg: ['doj-rfk', 'us-capitol'], I: Landmark, chip: 'JUSTICE DEPARTMENT'},
  noevidence: {bg: ['doj-rfk', 'us-capitol'], I: Search, chip: 'NO EVIDENCE, FOR NOW'},
  notsecret: {bg: ['senate-dirksen', 'us-capitol'], I: Mic, chip: 'SENATE BANKING · DEC 3'},
  nonpublic: {bg: ['nvidia-hq'], I: Lock, chip: 'HUANG’S LINE'},
  gone: {bg: ['stock-charts-monitor', 'nasdaq-marketsite'], I: TrendingDown, chip: 'OCT 6 → DEC 7'},
  next: {bg: ['sec-hq', 'nvidia-hq'], I: Hourglass, chip: '10-Q DUE WEDNESDAY'},
};

const have = new Set(available as string[]);
/** The first photo that exists in public/bg; throws if none does (no silent black frame). */
export const bgFor = (id: BeatId): string => {
  const hit = PLAN[id].bg.find((b) => have.has(b));
  if (!hit) throw new Error(`no background photo available for beat ${id}`);
  return `bg/${hit}.jpg`;
};
export const END_BG = 'nvidia-hq';
