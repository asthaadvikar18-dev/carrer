import {useMutation} from '@tanstack/react-query';
import {Link} from '@tanstack/react-router';
import {toast} from 'sonner';
import {resources} from '@/lib/api/resources';
import {AuthCard} from './AuthCard';
import {errorMessage} from './ui';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Button} from '@/components/ui/button';
export function AuthActionPage({action}:{action:'verify-email'|'forgot-password'|'reset-password'}){const title=action==='verify-email'?'Verify your email':action==='forgot-password'?'Forgot password':'Reset password';const fields=action==='forgot-password'?['email']:action==='verify-email'?['token']:['token','password'];const m=useMutation({mutationFn:(data:Record<string,string>)=>resources.authAction(action,data),onError:e=>toast.error(errorMessage(e))});return <AuthCard title={title} subtitle="Your request is handled securely by Flask.">{m.isSuccess?<p className="rounded-md bg-secondary p-4 text-sm">{action==='forgot-password'?'If the account exists, password reset instructions will be sent.':'Request completed. You can return to sign in.'}</p>:<form className="space-y-4" onSubmit={e=>{e.preventDefault();const data:Record<string,string>={};new FormData(e.currentTarget).forEach((v,k)=>{data[k]=String(v);});m.mutate(data);}}>{fields.map(f=><div key={f}><Label htmlFor={f}>{f==='password'?'New password':f==='token'?'Verification token':'Email'}</Label><Input id={f} name={f} required type={f==='password'?'password':f==='email'?'email':'text'} minLength={f==='password'?8:1}/></div>)}<Button disabled={m.isPending}>Continue</Button></form>}<Link to="/login" className="mt-4 block text-sm underline">Back to sign in</Link></AuthCard>;}
