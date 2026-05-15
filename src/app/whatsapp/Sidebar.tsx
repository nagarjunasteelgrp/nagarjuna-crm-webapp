"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { whatnavItems } from '@/api/CommonData';

export default function Sidebar({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const pathname = usePathname();

    return (
        <div className='flex pl-64'>
            <aside className="fixed  left-0 h-full w-60 bg-white shadow-2xl border-r flex flex-col py-6 px-2 z-20">
                <nav className="flex flex-col gap-2">
                    {whatnavItems?.map((item) => {
                        const isActive = item?.path?.includes(pathname)
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-2 rounded-md text-base font-medium transition-colors
                ${isActive ? 'bg-[#BAE6FD] shadow' : 'hover:bg-[#BAE6FD] '}
              `}
                            >
                                <Icon className="text-xl" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>
            </aside>
            <div className='h-auto overflow-auto mt-4 w-full'>
                {children}
            </div>
        </div>
    );
} 