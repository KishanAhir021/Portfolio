import { NextResponse } from 'next/server'; import { getAdminHash } from '../../../../lib/store'; import { isAdmin } from '../../../../lib/auth';
export const dynamic='force-dynamic';
export async function GET(){return NextResponse.json({configured:!!(await getAdminHash()),authenticated:await isAdmin()});}
