import {createFileRoute} from '@tanstack/react-router';
import {AnalyticsPage} from '@/components/app/AnalyticsPage';
import {pageHead} from '@/lib/head';
export const Route=createFileRoute('/tpo/analytics')({head:()=>pageHead('Analytics','CareerBridge AI Analytics.'),component:Page});
function Page(){return <AnalyticsPage />;}
