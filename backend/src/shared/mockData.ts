export const routes = [
  {
    routeId: "R001",
    vesselType: "Container",
    fuelType: "HFO",
    year: 2024,
    ghgIntensity: 91.0,
    fuelConsumption: 5000,
    distance: 12000,
    totalEmissions: 4500,
    is_baseline: true,
  },
  {
    routeId: "R002",
    vesselType: "BulkCarrier",
    fuelType: "LNG",
    year: 2024,
    ghgIntensity: 88.0,
    fuelConsumption: 4800,
    distance: 11500,
    totalEmissions: 4200,
    is_baseline: false,
  },

  {
    routeId: "R003",
    vesselType: "Container",
    fuelType: "LNG",
    year: 2024,
    ghgIntensity: 80, // VERY LOW → BIG SURPLUS
    fuelConsumption: 5000,
    distance: 10000,
    totalEmissions: 3000,
    is_baseline: false,
  },
];
