import {createFileRoute} from '@tanstack/react-router';
import {ProfilePage} from '@/components/app/ProfilePage';
import {pageHead} from '@/lib/head';
export const Route=createFileRoute('/student/profile')({head:()=>pageHead('Profile','CareerBridge AI profile.'),component:Page});
function Page(){return <ProfilePage />;}
