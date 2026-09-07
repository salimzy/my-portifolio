import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  

  const data = await req.json();

  const portfolio = await prisma.user.create({
    data: {
      ...data,
        },
  });

  return NextResponse.json(portfolio);
}
