import {createFileRoute} from '@tanstack/react-router';
import {SettingsPage} from '@/components/app/SettingsPage';
import {pageHead} from '@/lib/head';
export const Route=createFileRoute('/company/settings')({head:()=>pageHead('Settings','CareerBridge AI settings.'),component:Page});
function Page(){return <SettingsPage />;}
