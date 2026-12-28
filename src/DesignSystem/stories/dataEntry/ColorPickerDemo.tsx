import { useState } from 'react';
import { ColorPicker, Flex, Tag } from 'antd';

const BRAND_TEAL_PRESETS = [
    {
        label: 'Workplace Teal',
        colors: ['#e6f6f6', '#99dcdb', '#33b9b7', '#008188', '#006a70', '#003940'],
    },
    {
        label: 'Status Accent',
        colors: ['#049967', '#0879e2', '#c78600', '#eb1212'],
    },
];

export const ColorPickerDemo = () => {
    const [zoneColor, setZoneColor] = useState('#008188');

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={12} align="center">
                <ColorPicker
                    value={zoneColor}
                    showText
                    presets={BRAND_TEAL_PRESETS}
                    onChange={(_, css) => setZoneColor(css)}
                />
                <ColorPicker defaultValue="#008188" showText allowClear presets={BRAND_TEAL_PRESETS} />
                <Tag color={zoneColor}>Floor 2 Zone Map</Tag>
            </Flex>

            <Flex wrap gap={12} align="center">
                <ColorPicker size="large" defaultValue="#008188" showText />
                <ColorPicker defaultValue="#008188" showText />
                <ColorPicker size="small" defaultValue="#008188" showText />
                <ColorPicker disabled defaultValue="#008188" showText />
            </Flex>
        </Flex>
    );
};

