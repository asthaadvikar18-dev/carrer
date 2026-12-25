import { createFileRoute } from "@tanstack/react-router";
import { ParticipationPage } from "@/components/app/ParticipationPage";
import { pageHead } from "@/lib/head";
export const Route = createFileRoute("/company/participation")({head:()=>pageHead("Campus Participation","CareerBridge AI Campus Participation."),component:Page});
function Page(){return <ParticipationPage />;}
