import { seed } from './content';
import { neon } from '@neondatabase/serverless';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { revalidatePath } from 'next/cache';

const file = path.join(process.cwd(), '.data', 'content.json');
let initialized;
async function init() {
  if (process.env.DATABASE_URL) {
    const sql = neon(process.env.DATABASE_URL);
    await sql`CREATE TABLE IF NOT EXISTS portfolio_store (key text PRIMARY KEY, value jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())`;
    const rows = await sql`SELECT value FROM portfolio_store WHERE key = 'content'`;
    if (!rows.length) await sql`INSERT INTO portfolio_store (key, value) VALUES ('content', ${JSON.stringify(seed)}::jsonb) ON CONFLICT (key) DO NOTHING`;
    return;
  }
  await mkdir(path.dirname(file), { recursive: true });
  try { await readFile(file, 'utf8'); } catch { await writeFile(file, JSON.stringify(seed, null, 2)); }
}
export async function getContent() {
  initialized ||= init(); await initialized;
  if (process.env.DATABASE_URL) { const sql = neon(process.env.DATABASE_URL); const rows = await sql`SELECT value FROM portfolio_store WHERE key='content'`; return rows[0]?.value || seed; }
  try { return JSON.parse(await readFile(file, 'utf8')); } catch { return seed; }
}
export async function saveContent(value) {
  initialized ||= init(); await initialized;
  if (process.env.DATABASE_URL) { const sql = neon(process.env.DATABASE_URL); await sql`INSERT INTO portfolio_store (key,value,updated_at) VALUES ('content',${JSON.stringify(value)}::jsonb,now()) ON CONFLICT (key) DO UPDATE SET value=excluded.value, updated_at=now()`; }
  else { await writeFile(file, JSON.stringify(value, null, 2)); }
  revalidatePath('/', 'layout'); return value;
}
export async function getAdminAccount(){
  initialized ||= init(); await initialized;
  let value;
  if(process.env.DATABASE_URL){const sql=neon(process.env.DATABASE_URL);const rows=await sql`SELECT value FROM portfolio_store WHERE key='admin'`;value=rows[0]?.value;}
  else{try{value=JSON.parse(await readFile(path.join(process.cwd(),'.data','admin.json'),'utf8'));}catch{return null;}}
  if(!value?.password)return null;
  return {username:typeof value.username==='string'?value.username:'admin',password:value.password};
}
export async function getAdminHash(){return (await getAdminAccount())?.password||null;}
export async function saveAdminAccount(account){
  initialized ||= init(); await initialized;
  if(process.env.DATABASE_URL){const sql=neon(process.env.DATABASE_URL);await sql`INSERT INTO portfolio_store (key,value,updated_at) VALUES ('admin',${JSON.stringify(account)}::jsonb,now()) ON CONFLICT (key) DO UPDATE SET value=excluded.value,updated_at=now()`;return;}
  await writeFile(path.join(process.cwd(),'.data','admin.json'),JSON.stringify(account));
}
export async function saveAdminHash(password){const current=await getAdminAccount();await saveAdminAccount({username:current?.username||'admin',password});}
