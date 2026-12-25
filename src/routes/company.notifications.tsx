import {createFileRoute} from '@tanstack/react-router';
import {NotificationsPage} from '@/components/app/NotificationsPage';
import {pageHead} from '@/lib/head';
export const Route=createFileRoute('/company/notifications')({head:()=>pageHead('Notifications','CareerBridge AI notifications.'),component:Page});
function Page(){return <NotificationsPage />;}
