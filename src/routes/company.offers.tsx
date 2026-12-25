import { createFileRoute } from "@tanstack/react-router";
import { OffersPage } from "@/components/app/OffersPage";
import { pageHead } from "@/lib/head";
export const Route = createFileRoute("/company/offers")({head:()=>pageHead("Offers","CareerBridge AI Offers."),component:Page});
function Page(){return <OffersPage />;}
