import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer style={{ textAlign: 'center', padding: 'var(--space-4)', borderTop: '1px solid var(--color-border)', marginTop: 'var(--space-4)' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
                This calculator provides estimates only. Prices vary by region and should not be considered contractor advice.
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                <a href="https://scenariocalculators.com/privacy" style={{ color: 'var(--color-accent)', textDecoration: 'none' }}>Privacy Policy</a>
                {' | '}
                <a href="https://scenariocalculators.com/terms" style={{ color: 'var(--color-accent)', textDecoration: 'none' }}>Terms of Service</a>
            </p>
        </footer>
    );
};
