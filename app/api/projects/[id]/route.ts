import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

export async function PUT(req: Request,{props: Id}) {
  const session = await auth.api.getSession({
    headers: headers(),
  });

  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const data = await req.json();

  const project = await prisma.project.update({
   where:Id,
    data: {
      ...data,
      userId: session.user.id,
    },
  });

  return NextResponse.json(project);
}
