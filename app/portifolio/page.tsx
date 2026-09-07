import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/get-session';

export default async function PortfolioListPage() {
  const session = await getSession();

  const portfolios = await prisma.portfolio.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: { id: true, name: true },
      },
    },
  });

  return (
    <div className="mx-auto max-w-7xl p-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Portfolios</h1>

        {session?.user && (
          <Link
            href="/portfolio/new"
            className="rounded-lg bg-black px-4 py-2 text-white"
          >
            Add Portfolio
          </Link>
        )}
      </div>

      {portfolios.length === 0 && (
        <p className="text-gray-500">No portfolios yet.</p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {portfolios.map(portfolio => {
          const canEdit =
            session?.user &&
            (session.user.id === portfolio.userId);

          return (
            <div
              key={portfolio.id}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <div className="relative h-48 w-full overflow-hidden rounded-xl">
                <Image
                  src={portfolio.imageUrl}
                  alt={portfolio.title}
                  fill
                  className="object-cover"
                />
              </div>

              <h2 className="mt-4 text-xl font-semibold">
                {portfolio.title}
              </h2>

              <p className="mt-2 line-clamp-3 text-gray-600">
                {portfolio.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {portfolio.techStack.map(tech => (
                  <span
                    key={tech}
                    className="rounded-full bg-gray-100 px-3 py-1 text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between">
                <Link
                  href={`/portfolio/${portfolio.id}`}
                  className="text-sm font-medium text-blue-600"
                >
                  View
                </Link>

                {canEdit && (
                  <Link
                    href={`/portfolio/${portfolio.id}/edit`}
                    className="text-sm text-gray-700 hover:underline"
                  >
                    Edit
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
