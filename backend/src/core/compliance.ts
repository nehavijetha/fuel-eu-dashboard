export const TARGET = 89.3368;

export function calculateCB(ghg: number, fuel: number) {
  const energy = fuel * 41000;
  return (TARGET - ghg) * energy;
}
