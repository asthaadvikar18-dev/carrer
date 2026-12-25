import {createFileRoute} from '@tanstack/react-router';
import {VerificationPage} from '@/components/app/VerificationPage';
import {pageHead} from '@/lib/head';
export const Route=createFileRoute('/admin/verifications')({head:()=>pageHead('Verification Queues','CareerBridge AI Verification Queues.'),component:Page});
function Page(){return <VerificationPage />;}
