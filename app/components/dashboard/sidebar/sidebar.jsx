import {
  MdDashboard,
  MdSupervisedUserCircle,
  MdShoppingBag,
  MdAttachMoney,
  MdWork,
  MdAnalytics,
  MdPeople,
  MdOutlineSettings,
  MdHelpCenter,
  MdLogout,
} from 'react-icons/md';
import MenuLink from './menuLink/menuLink';
import Image from 'next/image';
import classes from './sidebar.module.css';
import { auth, signOut } from '@/auth';

const menuItems = [
  {
    title: 'Pages',
    list: [
      {
        title: 'Dashboard',
        path: '/dashboard',
        icon: <MdDashboard />,
      },
      {
        title: 'Users',
        path: '/dashboard/users',
        icon: <MdSupervisedUserCircle />,
      },
      {
        title: 'Products',
        path: '/dashboard/products',
        icon: <MdShoppingBag />,
      },
      {
        title: 'Transactions',
        path: '/dashboard/transactions',
        icon: <MdAttachMoney />,
      },
    ],
  },
  {
    title: 'Analytics',
    list: [
      {
        title: 'Revenue',
        path: '/dashboard/revenue',
        icon: <MdWork />,
      },
      {
        title: 'Reports',
        path: '/dashboard/reports',
        icon: <MdAnalytics />,
      },
      {
        title: 'Teams',
        path: '/dashboard/teams',
        icon: <MdPeople />,
      },
    ],
  },
  {
    title: 'User',
    list: [
      {
        title: 'Settings',
        path: '/dashboard/settings',
        icon: <MdOutlineSettings />,
      },
      {
        title: 'Help',
        path: '/dashboard/help',
        icon: <MdHelpCenter />,
      },
    ],
  },
];

async function Sidebar() {
  const session = await auth();
  const user = session?.user;
  return (
    <div className={classes.container}>
      <div className={classes.user}>
        <Image
          className={classes.userImage}
          src={user?.img || '/noavatar.png'}
          alt=""
          width="50"
          height="50"
        />
        <div className={classes.userDetail}>
          <span className={classes.username}>{user?.username}</span>
          <span className={classes.userTitle}>
            {user?.isAdmin ? 'Administrator' : 'User'}
          </span>
        </div>
      </div>
      <ul className={classes.list}>
        {menuItems.map((category) => (
          <li key={category.title}>
            <span className={classes.cat}>{category.title}</span>
            {category.list.map((item) => (
              <MenuLink key={item.title} item={item} />
            ))}
          </li>
        ))}
      </ul>
      <form
        action={async () => {
          'use server';
          await signOut({ redirectTo: '/login' });
        }}
      >
        <button type="submit" className={classes.logout}>
          <MdLogout />
          Logout
        </button>
      </form>
    </div>
  );
}
export default Sidebar;
