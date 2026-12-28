import { useState } from 'react';
import type { Key } from 'react';
import { Flex, Tree, Typography } from 'antd';
import type { TreeDataNode } from 'antd';

const { Text } = Typography;

const LOCATION_TREE: TreeDataNode[] = [
    {
        title: 'North Campus',
        key: 'north-campus',
        children: [
            {
                title: 'Building A',
                key: 'building-a',
                children: [
                    {
                        title: 'Floor 2',
                        key: 'floor-2',
                        children: [
                            { title: 'Room 204 · Air Sensor 01', key: 'room-204', isLeaf: true },
                            { title: 'Room 208 · Air Sensor 02', key: 'room-208', isLeaf: true },
                        ],
                    },
                ],
            },
            {
                title: 'Building B',
                key: 'building-b',
                children: [{ title: 'Floor 1 · Lobby Controller', key: 'b1-lobby', isLeaf: true }],
            },
        ],
    },
];

export const TreeDemo = () => {
    const [checkedKeys, setCheckedKeys] = useState<Key[]>(['room-204']);

    return (
        <Flex wrap gap={32} align="flex-start">
            <Flex vertical gap={6} style={{ minWidth: 220 }}>
                <Text strong>Checkable location tree</Text>
                <Tree
                    checkable
                    defaultExpandAll
                    checkedKeys={checkedKeys}
                    onCheck={(next) => setCheckedKeys(Array.isArray(next) ? next : next.checked)}
                    treeData={LOCATION_TREE}
                />
            </Flex>

            <Flex vertical gap={6} style={{ minWidth: 220 }}>
                <Text strong>Connected hierarchy lines</Text>
                <Tree showLine defaultExpandAll defaultSelectedKeys={['room-204']} treeData={LOCATION_TREE} />
            </Flex>

            <Flex vertical gap={6} style={{ minWidth: 240 }}>
                <Text strong>Directory tree</Text>
                <Tree.DirectoryTree defaultExpandAll defaultSelectedKeys={['room-204']} treeData={LOCATION_TREE} />
            </Flex>
        </Flex>
    );
};

