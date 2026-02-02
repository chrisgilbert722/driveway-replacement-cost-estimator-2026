import React from 'react';
import type { DrivewayInput } from '../logic/drivewayCalculations';

interface InputCardProps {
    values: DrivewayInput;
    onChange: (field: keyof DrivewayInput, value: string | number | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="length">Driveway Length (feet)</label>
                    <input
                        type="number"
                        id="length"
                        value={values.length}
                        min={1}
                        max={500}
                        onChange={(e) => onChange('length', Math.max(1, parseInt(e.target.value) || 1))}
                    />
                </div>

                <div>
                    <label htmlFor="width">Driveway Width (feet)</label>
                    <input
                        type="number"
                        id="width"
                        value={values.width}
                        min={1}
                        max={100}
                        onChange={(e) => onChange('width', Math.max(1, parseInt(e.target.value) || 1))}
                    />
                </div>

                <div>
                    <label htmlFor="materialType">Material Type</label>
                    <select
                        id="materialType"
                        value={values.materialType}
                        onChange={(e) => onChange('materialType', e.target.value)}
                    >
                        <option value="asphalt">Asphalt</option>
                        <option value="concrete">Concrete</option>
                        <option value="stamped-concrete">Stamped Concrete</option>
                        <option value="pavers">Pavers</option>
                        <option value="gravel">Gravel</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="thickness">Thickness</label>
                    <select
                        id="thickness"
                        value={values.thickness}
                        onChange={(e) => onChange('thickness', e.target.value)}
                    >
                        <option value="standard">Standard</option>
                        <option value="heavy-duty">Heavy-Duty (Trucks / RV)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="reinforcement">Reinforcement</label>
                    <select
                        id="reinforcement"
                        value={values.reinforcement}
                        onChange={(e) => onChange('reinforcement', e.target.value)}
                    >
                        <option value="none">None</option>
                        <option value="rebar-mesh">Rebar / Wire Mesh</option>
                    </select>
                </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
                <div className="checkbox-group" style={{ marginBottom: 'var(--space-3)' }}>
                    <input
                        type="checkbox"
                        id="oldRemoval"
                        checked={values.oldRemoval}
                        onChange={(e) => onChange('oldRemoval', e.target.checked)}
                    />
                    <label htmlFor="oldRemoval">Old Driveway Removal Required</label>
                </div>
                <div className="checkbox-group">
                    <input
                        type="checkbox"
                        id="drainageNeeded"
                        checked={values.drainageNeeded}
                        onChange={(e) => onChange('drainageNeeded', e.target.checked)}
                    />
                    <label htmlFor="drainageNeeded">Drainage / Grading Needed</label>
                </div>
            </div>
        </div>
    );
};
