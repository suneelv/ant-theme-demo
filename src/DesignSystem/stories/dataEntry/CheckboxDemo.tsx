import { useState } from 'react';
import { Checkbox, Divider, Flex } from 'antd';

const ZONE_SYSTEMS = ['HVAC', 'Lighting', 'Air Quality', 'Access Control'];

export const CheckboxDemo = () => {
    const [selectedSystems, setSelectedSystems] = useState<string[]>(['HVAC', 'Air Quality']);
    const allChecked = selectedSystems.length === ZONE_SYSTEMS.length;
    const indeterminate = selectedSystems.length > 0 && !allChecked;

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={16} align="center">
                <Checkbox>Unchecked</Checkbox>
                <Checkbox defaultChecked>Checked</Checkbox>
                <Checkbox indeterminate>Indeterminate</Checkbox>
                <Checkbox disabled>Disabled</Checkbox>
                <Checkbox disabled defaultChecked>
                    Disabled checked
                </Checkbox>
            </Flex>

            <Divider style={{ margin: 0 }} />

            <Flex vertical gap={10}>
                <Checkbox
                    indeterminate={indeterminate}
                    checked={allChecked}
                    onChange={(event) =>
                        setSelectedSystems(event.target.checked ? ZONE_SYSTEMS : [])
                    }
                >
                    Select all Building A, Floor 2 subsystems
                </Checkbox>
                <Checkbox.Group<string>
                    options={ZONE_SYSTEMS}
                    value={selectedSystems}
                    onChange={setSelectedSystems}
                />
            </Flex>
        </Flex>
    );
};

