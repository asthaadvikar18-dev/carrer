import {createFileRoute} from '@tanstack/react-router';
import {AuthActionPage} from '@/components/app/AuthActionPage';
import {pageHead} from '@/lib/head';
export const Route=createFileRoute('/reset-password')({head:()=>pageHead('Reset Password','Manage your CareerBridge AI account.'),component:Page});
function Page(){return <AuthActionPage action="reset-password"/>;}
