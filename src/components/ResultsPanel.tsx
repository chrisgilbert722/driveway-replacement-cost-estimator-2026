import React from 'react';
import type { DrivewayResult } from '../logic/drivewayCalculations';

interface ResultsPanelProps {
    result: DrivewayResult;
    material: string;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

const getMaterialLabel = (material: string): string => {
    const labels: Record<string, string> = {
        'asphalt': 'Asphalt',
        'concrete': 'Concrete',
        'stamped-concrete': 'Stamped Concrete',
        'pavers': 'Pavers',
        'gravel': 'Gravel'
    };
    return labels[material] || material;
};

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, material }) => {
    return (
        <div className="card" style={{ background: 'linear-gradient(135deg, #475569 0%, #334155 100%)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Driveway Replacement Cost ({getMaterialLabel(material)} - {result.squareFeet.toLocaleString()} sq ft)
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-1)' }}>
                    {formatCurrency(result.totalLow)} – {formatCurrency(result.totalHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.85 }}>
                    Typical installation: {result.timelineEstimate}
                </p>
            </div>
        </div>
    );
};
