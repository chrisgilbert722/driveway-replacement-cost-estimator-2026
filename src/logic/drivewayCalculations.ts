export type MaterialType = 'asphalt' | 'concrete' | 'stamped-concrete' | 'pavers' | 'gravel';
export type Thickness = 'standard' | 'heavy-duty';
export type Reinforcement = 'none' | 'rebar-mesh';

export interface DrivewayInput {
    length: number;
    width: number;
    materialType: MaterialType;
    thickness: Thickness;
    oldRemoval: boolean;
    drainageNeeded: boolean;
    reinforcement: Reinforcement;
}

export interface DrivewayResult {
    squareFeet: number;
    baseCostLow: number;
    baseCostHigh: number;
    removalCostLow: number;
    removalCostHigh: number;
    drainageCostLow: number;
    drainageCostHigh: number;
    reinforcementCostLow: number;
    reinforcementCostHigh: number;
    totalLow: number;
    totalHigh: number;
    costPerSqftLow: number;
    costPerSqftHigh: number;
    timelineEstimate: string;
    maintenanceNote: string;
    lifespanNote: string;
}

const BASE_COST_PER_SQFT: Record<MaterialType, { low: number; high: number }> = {
    'asphalt': { low: 3, high: 7 },
    'concrete': { low: 6, high: 12 },
    'stamped-concrete': { low: 10, high: 20 },
    'pavers': { low: 12, high: 30 },
    'gravel': { low: 1.5, high: 4 }
};

const THICKNESS_MULTIPLIERS: Record<Thickness, number> = {
    'standard': 1.0,
    'heavy-duty': 1.25
};

const REMOVAL_COST_PER_SQFT = { low: 1, high: 3 };
const DRAINAGE_COSTS = { low: 500, high: 2500 };
const REINFORCEMENT_COST_PER_SQFT = { low: 2, high: 5 };

const TIMELINE_ESTIMATES: Record<MaterialType, string> = {
    'asphalt': '1-2 days',
    'concrete': '2-4 days + 7 days curing',
    'stamped-concrete': '3-5 days + 7 days curing',
    'pavers': '3-7 days',
    'gravel': '1-2 days'
};

const MAINTENANCE_NOTES: Record<MaterialType, string> = {
    'asphalt': 'Seal coat every 2-3 years ($0.15-$0.25/sq ft). Fill cracks promptly. Avoid heavy loads in hot weather. Most affordable maintenance requirements.',
    'concrete': 'Seal every 2-5 years. Clean stains quickly to prevent absorption. May crack over time in freeze-thaw climates. Relatively low maintenance.',
    'stamped-concrete': 'Reseal every 2-3 years to protect color and pattern. More maintenance than plain concrete. Repair chips promptly to maintain appearance.',
    'pavers': 'Re-sand joints every 1-2 years. Individual pavers can be replaced if damaged. Weed prevention needed between joints. Moderate maintenance.',
    'gravel': 'Rake and redistribute regularly. Add fresh gravel every 1-2 years. May require weed control. Lowest upfront cost but ongoing maintenance.'
};

const LIFESPAN_NOTES: Record<MaterialType, string> = {
    'asphalt': 'Typical lifespan 15-20 years with proper maintenance. May need resurfacing at 10-15 years. Climate affects longevity significantly.',
    'concrete': 'Typical lifespan 25-30+ years. Very durable but can crack in freeze-thaw conditions. Difficult to repair—often requires full replacement.',
    'stamped-concrete': 'Lifespan 20-25 years. Pattern may fade over time without resealing. Repairs more visible than plain concrete.',
    'pavers': 'Lifespan 25-50+ years. Individual pavers can be replaced. Most flexible option for repairs and modifications.',
    'gravel': 'Indefinite with ongoing maintenance. Gravel disperses over time and needs replenishment. May not suit all property types or HOA requirements.'
};

export function calculateDrivewayCost(input: DrivewayInput): DrivewayResult {
    // Calculate square footage
    const squareFeet = input.length * input.width;

    // Get base costs
    const baseCostPerSqft = BASE_COST_PER_SQFT[input.materialType];
    const thicknessMultiplier = THICKNESS_MULTIPLIERS[input.thickness];

    // Calculate base material/labor cost
    const baseCostLow = Math.round(squareFeet * baseCostPerSqft.low * thicknessMultiplier);
    const baseCostHigh = Math.round(squareFeet * baseCostPerSqft.high * thicknessMultiplier);

    // Removal costs
    const removalCostLow = input.oldRemoval ? Math.round(squareFeet * REMOVAL_COST_PER_SQFT.low) : 0;
    const removalCostHigh = input.oldRemoval ? Math.round(squareFeet * REMOVAL_COST_PER_SQFT.high) : 0;

    // Drainage costs
    const drainageCostLow = input.drainageNeeded ? DRAINAGE_COSTS.low : 0;
    const drainageCostHigh = input.drainageNeeded ? DRAINAGE_COSTS.high : 0;

    // Reinforcement costs (applicable to concrete types)
    let reinforcementCostLow = 0;
    let reinforcementCostHigh = 0;
    if (input.reinforcement === 'rebar-mesh' && (input.materialType === 'concrete' || input.materialType === 'stamped-concrete')) {
        reinforcementCostLow = Math.round(squareFeet * REINFORCEMENT_COST_PER_SQFT.low);
        reinforcementCostHigh = Math.round(squareFeet * REINFORCEMENT_COST_PER_SQFT.high);
    }

    // Total costs
    const totalLow = baseCostLow + removalCostLow + drainageCostLow + reinforcementCostLow;
    const totalHigh = baseCostHigh + removalCostHigh + drainageCostHigh + reinforcementCostHigh;

    // Cost per square foot
    const costPerSqftLow = squareFeet > 0 ? Math.round((totalLow / squareFeet) * 100) / 100 : 0;
    const costPerSqftHigh = squareFeet > 0 ? Math.round((totalHigh / squareFeet) * 100) / 100 : 0;

    return {
        squareFeet,
        baseCostLow,
        baseCostHigh,
        removalCostLow,
        removalCostHigh,
        drainageCostLow,
        drainageCostHigh,
        reinforcementCostLow,
        reinforcementCostHigh,
        totalLow,
        totalHigh,
        costPerSqftLow,
        costPerSqftHigh,
        timelineEstimate: TIMELINE_ESTIMATES[input.materialType],
        maintenanceNote: MAINTENANCE_NOTES[input.materialType],
        lifespanNote: LIFESPAN_NOTES[input.materialType]
    };
}
