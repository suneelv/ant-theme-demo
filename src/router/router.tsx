import { Navigate, createBrowserRouter } from 'react-router';
import { DesignSystemLayout } from '../DesignSystem/DesignSystemLayout';
import { DesignSystemPage } from '../DesignSystem/DesignSystemPage';
import { Experiments } from '../Experiments/Experiments';
import { Home } from '../Home/Home';
import { ThemeDemo } from '../ThemeDemo/ThemeDemo';
import { AppLayout } from './AppLayout';
import { Path } from './paths';

export const router = createBrowserRouter(
    [
        {
            element: <AppLayout />,
            children: [
                { index: true, element: <Home /> },
                { path: Path.Diff, element: <ThemeDemo /> },
                { path: Path.Experiments, element: <Experiments /> },
                {
                    path: Path.DesignSystem,
                    element: <DesignSystemLayout />,
                    children: [
                        { index: true, element: <Navigate to="setup" replace /> },
                        { path: ':slug', element: <DesignSystemPage /> },
                    ],
                },
                { path: '*', element: <Navigate to={Path.Home} replace /> },
            ],
        },
    ],
    { basename: import.meta.env.BASE_URL },
);
