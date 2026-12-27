import { useState } from 'react';
import { AutoComplete, Flex } from 'antd';

const STATIC_ASSETS = [
    { value: 'Air Sensor 01 · Building A, Floor 2' },
    { value: 'Air Sensor 02 · Building A, Floor 2' },
    { value: 'Room 204 · Conference Display' },
    { value: 'HVAC Controller 01 · North Campus' },
];

const SCOPES = ['North Campus', 'Building A · Floor 2', 'Room 204'];

export const AutoCompleteDemo = () => {
    const [assetQuery, setAssetQuery] = useState('');
    const [scopedOptions, setScopedOptions] = useState<{ value: string }[]>([]);

    const handleScopeSearch = (query: string) => {
        const trimmed = query.trim();
        setScopedOptions(
            trimmed ? SCOPES.map((scope) => ({ value: `${trimmed} in ${scope}` })) : [],
        );
    };

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={12} align="center">
                <AutoComplete
                    allowClear
                    style={{ width: 280 }}
                    value={assetQuery}
                    onChange={setAssetQuery}
                    options={STATIC_ASSETS}
                    placeholder="Filter workplace devices"
                    filterOption={(input, option) =>
                        (option?.value ?? '').toLowerCase().includes(input.toLowerCase())
                    }
                />
                <AutoComplete
                    allowClear
                    style={{ width: 280 }}
                    options={scopedOptions}
                    onSearch={handleScopeSearch}
                    placeholder="Type metric for scoped queries"
                />
            </Flex>

            <Flex wrap gap={12} align="center">
                <AutoComplete
                    size="large"
                    style={{ width: 180 }}
                    options={STATIC_ASSETS}
                    placeholder="Large"
                />
                <AutoComplete
                    style={{ width: 180 }}
                    options={STATIC_ASSETS}
                    placeholder="Default"
                />
                <AutoComplete
                    size="small"
                    style={{ width: 180 }}
                    options={STATIC_ASSETS}
                    placeholder="Small"
                />
                <AutoComplete
                    status="error"
                    style={{ width: 180 }}
                    options={STATIC_ASSETS}
                    defaultValue="Unassigned sensor"
                />
            </Flex>
        </Flex>
    );
};

