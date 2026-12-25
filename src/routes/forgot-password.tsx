import {createFileRoute} from '@tanstack/react-router';
import {AuthActionPage} from '@/components/app/AuthActionPage';
import {pageHead} from '@/lib/head';
export const Route=createFileRoute('/forgot-password')({head:()=>pageHead('Forgot Password','Manage your CareerBridge AI account.'),component:Page});
function Page(){return <AuthActionPage action="forgot-password"/>;}
