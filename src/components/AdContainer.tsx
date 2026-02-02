import React from 'react';

interface AdContainerProps {
    slotId: string;
    sticky?: boolean;
}

export const AdContainer: React.FC<AdContainerProps> = ({ slotId, sticky = false }) => {
    if (sticky) {
        return (
            <div
                id={slotId}
                style={{
                    position: 'sticky',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    minHeight: 50,
                    backgroundColor: 'var(--color-bg-card)',
                    borderTop: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-text-secondary)',
                    fontSize: '0.75rem'
                }}
            >
                {/* Ad slot: {slotId} */}
            </div>
        );
    }

    return (
        <div
            id={slotId}
            style={{
                minHeight: 100,
                backgroundColor: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-secondary)',
                fontSize: '0.75rem'
            }}
        >
            {/* Ad slot: {slotId} */}
        </div>
    );
};
