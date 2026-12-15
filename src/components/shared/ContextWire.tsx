import { BaseEdge, type Edge, type EdgeProps } from '@xyflow/react';
import { CARD_WIDTH } from './building';

/**
 * A wire that drops straight from the Context bar to one card. It runs in the
 * gap beside the other cards, so it never looks like it passes through them.
 */
export type ContextWireData = {
  /** Bottom edge of the Context bar. */
  barY: number;
  /** Where the wire plugs in: the card's top, or one of its sides. */
  side: 'top' | 'left' | 'right';
  /** For 'top': distance from the card's centre. */
  offset?: number;
  live: boolean;
};

const LANE_GAP = 18; // between a card's side and the wire running past it
const SIDE_Y = 48; //   how far down the side the wire plugs in
const RADIUS = 10;

// targetX / targetY are the middle of the card's top edge, so wires follow dragged cards.
export function ContextWire({ targetX, targetY, data, style }: EdgeProps<Edge<ContextWireData>>) {
  if (!data) return null;
  const { barY, side, offset = 0, live } = data;

  let path: string;
  let start: number;
  let end: { x: number; y: number };
  if (side === 'top') {
    end = { x: targetX + offset, y: targetY };
    start = end.x;
    path = `M ${start} ${barY} V ${end.y}`;
  } else {
    const dir = side === 'left' ? 1 : -1;
    end = { x: targetX - dir * (CARD_WIDTH / 2), y: targetY + SIDE_Y };
    const lane = end.x - dir * LANE_GAP;
    start = lane;
    path = `M ${lane} ${barY} V ${end.y - RADIUS} Q ${lane} ${end.y} ${lane + dir * RADIUS} ${end.y} H ${end.x}`;
  }

  const color = live ? '#7F56D9' : '#98A2B3';

  return (
    <>
      <BaseEdge path={path} style={style} />
      {/* Terminal on the busbar */}
      <rect x={start - 7} y={barY - 16} width={14} height={22} rx={3} fill="#FFFFFF" stroke={color} strokeWidth={2} />
      <circle cx={start} cy={barY - 5} r={3} fill={color} />
      <circle cx={end.x} cy={end.y} r={4} fill={color} />
    </>
  );
}
