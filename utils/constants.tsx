
type NavProps = {
    id: number;
    title: string;
    path: string
}

// NavbarLinks
export const navLinks: NavProps[] = [
    {
        id: 1,
        title: 'accueil',
        path: '/'
    },
    {
        id: 2,
        title: 'services',
        path: '#services'
    },
    {
        id: 3,
        title: 'À propos',
        path: '#a-propos'
    },
]