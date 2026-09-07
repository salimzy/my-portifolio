import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/get-session';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from 'react';

export default async function ProjectsPage() {
  const session = await getSession();

  const projects = await prisma.portfolio.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  return (
    <div className="mx-auto max-w-7xl p-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Projects</h1>

        {session?.user && (
          <Link
            href="/portfolio/new"
            className="rounded-xl bg-black px-5 py-2 text-white"
          >
            New Project
          </Link>
        )}
      </div>

      {projects.length === 0 ? (
        <p className="text-gray-500">No projects found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project: { userId: string; id: Key | null | undefined; imageUrl: string | StaticImport; title: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; description: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; techStack: any[]; slug: any; }) => {
            const canEdit =
              session?.user &&
              (session.user.id === project.userId);

            return (
              <div
                key={project.id}
                className="rounded-2xl border bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={project.imageUrl}
                    // alt={project.title}
                    fill
                    className="rounded-t-2xl object-cover"
                  />
                </div>

                <div className="space-y-3 p-5">
                  <h2 className="text-xl font-semibold">
                    {project.title}
                  </h2>

                  <p className="line-clamp-3 text-sm text-gray-600">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map(tech => (
                      <span
                        key={tech}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-sm font-medium text-blue-600"
                    >
                      View →
                    </Link>

                    {canEdit && (
                      <Link
                        href={`/portfolio/${project.id}/edit`}
                        className="text-sm text-gray-500 hover:text-black"
                      >
                        Edit
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
