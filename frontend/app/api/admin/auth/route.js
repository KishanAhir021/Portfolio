import { NextResponse } from 'next/server';
import { compare,hash } from 'bcryptjs';
import { timingSafeEqual } from 'node:crypto';
import { createSession,isAdmin } from '@backend/auth';
import { getAdminAccount,saveAdminAccount } from '@backend/store';
export const dynamic='force-dynamic';
const attempts=new Map();
function validSetupToken(candidate){
  if(process.env.NODE_ENV!=='production')return true;
  const expected=process.env.ADMIN_SETUP_TOKEN;
  if(!expected||typeof candidate!=='string')return false;
  const a=Buffer.from(expected),b=Buffer.from(candidate);
  return a.length===b.length&&timingSafeEqual(a,b);
}
function validUsername(value){return typeof value==='string'&&/^[a-zA-Z0-9._-]{3,64}$/.test(value);}
export async function POST(req){
  try{
    const ip=req.headers.get('x-forwarded-for')||'local',n=attempts.get(ip)||0;
    if(n>=8)return NextResponse.json({message:'Too many attempts. Try again later.'},{status:429});
    const body=await req.json();
    if(body.action==='logout'){
      if(!await isAdmin())return NextResponse.json({message:'Sign in required.'},{status:401});
      const out=NextResponse.json({ok:true});
      out.cookies.set('portfolio_session','',{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/',maxAge:0});
      return out;
    }
    if(!validUsername(body.username))return NextResponse.json({message:'Use a username with 3-64 letters, numbers, dots, underscores, or hyphens.'},{status:400});
    if(typeof body.password!=='string'||body.password.length<12||body.password.length>200)return NextResponse.json({message:'Use a password between 12 and 200 characters.'},{status:400});
    const account=await getAdminAccount();
    if(body.action==='setup'){
      if(!validSetupToken(body.setupToken)){attempts.set(ip,n+1);return NextResponse.json({message:'A valid production setup token is required.'},{status:403});}
      if(account)return NextResponse.json({message:'Admin is already set up.'},{status:409});
      await saveAdminAccount({username:body.username.toLowerCase(),password:await hash(body.password,12)});
    }else if(body.action==='login'){
      if(!account||body.username.toLowerCase()!==account.username.toLowerCase()||!await compare(body.password,account.password)){
        attempts.set(ip,n+1);return NextResponse.json({message:'Username or password is incorrect.'},{status:401});
      }
    }else if(body.action==='change'){
      if(!await isAdmin())return NextResponse.json({message:'Sign in required.'},{status:401});
      if(!account||!await compare(body.current,account.password))return NextResponse.json({message:'Current password is incorrect.'},{status:401});
      await saveAdminAccount({...account,password:await hash(body.password,12)});
    }else return NextResponse.json({message:'Unknown action.'},{status:400});
    const token=await createSession(),out=NextResponse.json({ok:true});
    out.cookies.set('portfolio_session',token,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/',maxAge:60*60*12});
    attempts.delete(ip);return out;
  }catch{return NextResponse.json({message:'Unable to complete sign in.'},{status:500});}
}
