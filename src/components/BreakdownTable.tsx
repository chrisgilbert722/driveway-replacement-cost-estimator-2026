import React from 'react';
import type { DrivewayResult } from '../logic/drivewayCalculations';

interface BreakdownTableProps {
    result: DrivewayResult;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

export const BreakdownTable: React.FC<BreakdownTableProps> = ({ result }) => {
    const rows = [
        { label: 'Materials & Installation', low: result.baseCostLow, high: result.baseCostHigh }
    ];

    if (result.removalCostLow > 0) {
        rows.push({ label: 'Old Driveway Removal', low: result.removalCostLow, high: result.removalCostHigh });
    }

    if (result.drainageCostLow > 0) {
        rows.push({ label: 'Drainage / Grading', low: result.drainageCostLow, high: result.drainageCostHigh });
    }

    if (result.reinforcementCostLow > 0) {
        rows.push({ label: 'Reinforcement (Rebar/Mesh)', low: result.reinforcementCostLow, high: result.reinforcementCostHigh });
    }

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: 'var(--space-4)', color: 'var(--color-text-primary)' }}>
                Cost Breakdown
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                        <th style={{ textAlign: 'left', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Category</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Low</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>High</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, index) => (
                        <tr key={index} style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>{row.label}</td>
                            <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(row.low)}</td>
                            <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(row.high)}</td>
                        </tr>
                    ))}
                    <tr style={{ fontWeight: 600 }}>
                        <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>Total Estimated Cost</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-accent)' }}>{formatCurrency(result.totalLow)}</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-accent)' }}>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>

            <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: 'var(--color-bg-app)', borderRadius: 'var(--radius-md)', fontSize: '0.875rem' }}>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
                    <strong>Cost Per Square Foot:</strong> ${result.costPerSqftLow} – ${result.costPerSqftHigh} (all-in)
                </p>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    <strong>Lifespan:</strong> {result.lifespanNote}
                </p>
            </div>

            <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: 'var(--color-warning)', color: 'white', borderRadius: 'var(--radius-md)', fontSize: '0.8125rem' }}>
                <strong>Maintenance:</strong> {result.maintenanceNote}
            </div>
        </div>
    );
};
