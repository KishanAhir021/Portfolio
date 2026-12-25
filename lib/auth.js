import { SignJWT, jwtVerify } from 'jose'; import { cookies } from 'next/headers';
const key=()=>new TextEncoder().encode(process.env.SESSION_SECRET||'local-development-session-secret-replace-before-deploy-32bytes');
export async function createSession(){return new SignJWT({admin:true}).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('12h').sign(key());}
export async function isAdmin(){try{const token=(await cookies()).get('portfolio_session')?.value;if(!token)return false;const {payload}=await jwtVerify(token,key());return payload.admin===true;}catch{return false;}}
