// The building shown on both Power Flow (props) and Global Power (Context).
// Same cards in the same places, so the only difference is how power travels.

export type Level = 'floor' | 'hallway' | 'apartment' | 'room';

export interface BuildingCard {
  id: string;
  level: Level;
  label: string;
  /** Floor number, hallway id, apartment or room number. */
  number: string;
  parent: string;
  /** Every breaker between the main one and this card, its own included. */
  path: string[];
  position: { x: number; y: number };
}

const plan = [
  { floor: 1, apartments: [{ id: '101', room: 'Living Room' }, { id: '102', room: 'Bedroom' }] },
  { floor: 2, apartments: [{ id: '201', room: 'Kitchen' }, { id: '202', room: 'Bathroom' }] },
  { floor: 3, apartments: [{ id: '301', room: 'Office' }, { id: '302', room: 'Dining' }] },
];

export const CARD_WIDTH = 190;
export const MAIN_WIDTH = 290;
const APARTMENT_GAP = 220;
const FLOOR_GAP = 50; // extra space between one floor's column and the next
export const rowY = { main: 0, floor: 200, hallway: 490, apartment: 780, room: 1070 };

// Each card is centred over the ones it feeds.
const centreOf = (apartmentIndex: number) =>
  apartmentIndex * APARTMENT_GAP + Math.floor(apartmentIndex / 2) * FLOOR_GAP;

export const mainPosition = { x: centreOf(2.5) - MAIN_WIDTH / 2, y: rowY.main };

const place = (level: Level, centre: number) => ({ x: centre - CARD_WIDTH / 2, y: rowY[level] });

/** Parents always come before the cards they feed. */
export const buildingCards: BuildingCard[] = plan.flatMap(({ floor, apartments }, f) => {
  const floorId = `floor${floor}`;
  const hallwayId = `hallway${floor}`;
  const centre = centreOf(f * 2 + 0.5);

  return [
    { id: floorId, level: 'floor', label: `Floor ${floor}`, number: `${floor}`, parent: 'main', path: [floorId], position: place('floor', centre) },
    { id: hallwayId, level: 'hallway', label: `Hallway ${floor}`, number: `Hall-${floor}`, parent: floorId, path: [floorId, hallwayId], position: place('hallway', centre) },
    ...apartments.flatMap(({ id, room }, a): BuildingCard[] => {
      const apartmentId = `apt${id}`;
      const path = [floorId, hallwayId, apartmentId];
      const x = centreOf(f * 2 + a);
      return [
        { id: apartmentId, level: 'apartment', label: `Apt ${id}`, number: id, parent: hallwayId, path, position: place('apartment', x) },
        { id: `room${id}`, level: 'room', label: room, number: id, parent: apartmentId, path, position: place('room', x) },
      ];
    }),
  ];
});
