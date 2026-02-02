import React from 'react';

export const Header: React.FC = () => {
    return (
        <header style={{ textAlign: 'center', marginBottom: 'var(--space-2)' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
                Driveway Replacement Cost Estimator
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem' }}>
                Estimate driveway replacement costs for your property in 2026
            </p>
        </header>
    );
};
