import { Layout, Menu } from 'antd';
import { NavLink, Outlet, useLocation } from 'react-router';
import { Path } from './paths';

const { Header, Content } = Layout;

const NAV_ITEMS = [
    { key: Path.Home, label: <NavLink to={Path.Home}>Home</NavLink> },
    { key: Path.Diff, label: <NavLink to={Path.Diff}>Diff</NavLink> },
    { key: Path.Experiments, label: <NavLink to={Path.Experiments}>Experiments</NavLink> },
    { key: Path.DesignSystem, label: <NavLink to={Path.DesignSystem}>Design System</NavLink> },
];

const resolveActiveNavKey = (pathname: string): string => {
    if (pathname === Path.DesignSystem || pathname.startsWith(`${Path.DesignSystem}/`)) {
        return Path.DesignSystem;
    }
    return pathname;
};

export const AppLayout = () => {
    const { pathname } = useLocation();
    const selectedKey = resolveActiveNavKey(pathname);

    return (
        <Layout style={{ height: '100%' }}>
            <Header>
                <Menu mode="horizontal" selectedKeys={[selectedKey]} items={NAV_ITEMS} style={{ minWidth: 0 }} />
            </Header>
            <Content style={{ flex: 1, minHeight: 0 }}>
                <Outlet />
            </Content>
        </Layout>
    );
};
