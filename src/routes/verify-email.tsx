import {createFileRoute} from '@tanstack/react-router';
import {AuthActionPage} from '@/components/app/AuthActionPage';
import {pageHead} from '@/lib/head';
export const Route=createFileRoute('/verify-email')({head:()=>pageHead('Verify Email','Manage your CareerBridge AI account.'),component:Page});
function Page(){return <AuthActionPage action="verify-email"/>;}
