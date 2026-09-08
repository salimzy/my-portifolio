 "use client";

import Link from "next/link";
import { redirect, usePathname } from "next/navigation";
import prisma from "@/lib/auth"
// import auth from "@/lib/auth"

export default async function Sidebar() {
  const pathname = usePathname();
   const session = await prisma.auth.api.getSession();
const user =session.user;
  if (!session?.user) {
    redirect('/login');
  }

  /*
  ['Dashboard', 'Marketplace', 'Categories',
   'My Products', 'Orders',
   'Wallet', 'Analytics', 'Settings'].
  */
  const nav = [
    { href: '/admin/dashboard', label: 'Dashboard'},
    { href: '/admin/projects', label: 'projects' },
    { href: '#', label: 'things'},
    { href: '#', label: 'Analytics' },
    { href: '#', label: 'Settings' },
  ];
   const isActive = (href: string) => pathname === href || pathname?.includes(href.split('/')[2]);

    return (
        <aside className="w-64 p-6 border-r border-slate-700/50 glass overflow-y-auto">
        <h1 className="text-2xl font-bold gradient-text">DigitalHub</h1>
        <p className="text-xs text-slate-400 mb-8">Premium Marketplace { user.name}</p>

        <nav className=" space-y-2 flex flex-col text-sm">
          {nav.map(
            (item) => {
               const active = isActive(item.href);
               return(
              <Link
                key={item.href + item.label}
                href={item.href}
                className={`px-4 py-3 rounded-lg cursor-pointer ${
                 active
                    ? 'sidebar-active text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
               );
         
         }
              )}
        </nav>
      </aside>
    );
}
 
