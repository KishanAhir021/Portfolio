import { NextResponse } from 'next/server'; import { getAdminHash } from '@backend/store'; import { isAdmin } from '@backend/auth';
export const dynamic='force-dynamic';
export async function GET(){return NextResponse.json({configured:!!(await getAdminHash()),authenticated:await isAdmin()});}
