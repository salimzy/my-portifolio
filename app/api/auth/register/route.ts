import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

export async function POST(req: Request) {
  const data = await req.json();

  const portfolio = await prisma.user.create({
    data: {
      ...data,
    
    },
  });

  return NextResponse.json(portfolio);
}
