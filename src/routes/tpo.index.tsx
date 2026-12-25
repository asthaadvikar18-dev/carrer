import {createFileRoute} from '@tanstack/react-router';
import {AnalyticsPage} from '@/components/app/AnalyticsPage';
import {pageHead} from '@/lib/head';
export const Route=createFileRoute('/tpo/')({head:()=>pageHead('Placement Overview','CareerBridge AI Placement Overview.'),component:Page});
function Page(){return <AnalyticsPage dashboard/>;}
