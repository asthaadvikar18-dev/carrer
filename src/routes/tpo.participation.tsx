import { createFileRoute } from "@tanstack/react-router";
import { ParticipationPage } from "@/components/app/ParticipationPage";
import { pageHead } from "@/lib/head";
export const Route = createFileRoute("/tpo/participation")({head:()=>pageHead("Company Participation","CareerBridge AI Company Participation."),component:Page});
function Page(){return <ParticipationPage tpo/>;}
