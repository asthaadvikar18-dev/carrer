import {createFileRoute} from '@tanstack/react-router';
import {VerificationPage} from '@/components/app/VerificationPage';
import {pageHead} from '@/lib/head';
export const Route=createFileRoute('/tpo/verifications')({head:()=>pageHead('Student Verification','CareerBridge AI Student Verification.'),component:Page});
function Page(){return <VerificationPage student/>;}
