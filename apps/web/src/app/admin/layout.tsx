import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import Link from 'next/link';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isAuthenticated, isLoading } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && (!isAuthenticated || user?.role !== 'ADMIN')) {
            router.push('/');
        }
    }, [isAuthenticated, user, isLoading, router]);

    if (isLoading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    if (!isAuthenticated || user?.role !== 'ADMIN') {
        return null;
    }

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md">
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-indigo-600">Tiimi Admin</h1>
                </div>
                <nav className="mt-6">
                    <Link
                        href="/admin"
                        className="block px-6 py-3 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                        Dashboard
                    </Link>
                    <Link
                        href="/admin/users"
                        className="block px-6 py-3 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                        Users
                    </Link>
                    <Link
                        href="/admin/content"
                        className="block px-6 py-3 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                        Content Moderation
                    </Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    );
}
