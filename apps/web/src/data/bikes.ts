export type BikeType = 'scooter' | 'commuter' | 'cruiser' | 'adventure';

export interface Bike {
  type: BikeType;
  name: string;
  goodFor: string;
  description: string;
}

export const bikes: readonly Bike[] = [
  {
    type: 'scooter',
    name: 'Scooter',
    goodFor: 'Town lanes and short hops',
    description: 'No gears to change and a step-through seat. Easy to park, with room for a small bag.',
  },
  {
    type: 'commuter',
    name: 'Commuter bike',
    goodFor: 'Day trips on a budget',
    description: 'Light, simple and easy on fuel. A good pick if you already ride with gears.',
  },
  {
    type: 'cruiser',
    name: 'Cruiser',
    goodFor: 'Long, open roads',
    description: 'A heavier bike with a low seat and a relaxed riding position, for unhurried miles.',
  },
  {
    type: 'adventure',
    name: 'Adventure bike',
    goodFor: 'Rough and hilly roads',
    description: 'Tall, with long suspension for broken surfaces. Best for riders with some experience.',
  },
];

export const isBikeType = (value: string | null): value is BikeType =>
  bikes.some((bike) => bike.type === value);
