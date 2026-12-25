import {useAuth} from '@/lib/auth';
import {USE_MOCK} from '@/lib/api';
import {PageHeader} from './ui';
export function SettingsPage(){const {user}=useAuth();return <><PageHeader title="Account settings"/><div className="rounded-lg border bg-card p-6"><p className="font-medium">{user?.name}</p><p className="text-muted-foreground">{user?.email}</p><p className="mt-4 text-sm">Portal: {user?.role.replace('_',' ')} · Account: {user?.status}</p><p className="mt-4 text-sm text-muted-foreground">{USE_MOCK?'You are using sample data. No real documents, messages or AI requests are sent.':'Connected to the Flask API.'} Token refresh behavior is awaiting the Flask API contract.</p></div></>;}
