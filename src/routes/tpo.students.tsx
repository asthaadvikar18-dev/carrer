import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { pageHead } from "@/lib/head";
import { PageHeader,errorMessage } from "@/components/app/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
export const Route=createFileRoute('/tpo/students')({head:()=>pageHead('Student Roster','Preview and validate your campus roster before importing.'),component:Page});
function Page(){const [file,setFile]=useState<File|null>(null);const preview=useMutation({mutationFn:api.rosterPreview,onError:e=>toast.error(errorMessage(e))});const commit=useMutation({mutationFn:api.rosterCommit,onSuccess:d=>toast.success(`${d.inserted} students imported`),onError:e=>toast.error(errorMessage(e))});const rows=preview.data??[];
 return <><PageHeader title="Student roster" description="Upload CSV or XLSX, review errors, then confirm the import. Required columns: roll_no, name, email, branch, batch, cgpa."/><div className="rounded-lg border bg-card p-6"><Label htmlFor="roster">Roster file</Label><div className="mt-2 flex flex-wrap gap-3"><Input id="roster" type="file" accept=".csv,.xlsx" className="max-w-md" onChange={e=>{setFile(e.target.files?.[0]??null);preview.reset();commit.reset();}}/><Button disabled={!file||preview.isPending} onClick={()=>file&&preview.mutate(file)}>Preview roster</Button></div><p className="mt-3 text-sm text-muted-foreground">Demo mode supports CSV. XLSX parsing is handled by Flask in live mode.</p></div>
 {rows.length>0&&<><div className="mt-6 overflow-x-auto rounded-lg border bg-card"><table className="w-full text-left text-sm"><thead className="bg-muted"><tr>{['Roll','Name','Email','Branch','Batch','CGPA','Validation'].map(h=><th key={h} className="p-3">{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i} className="border-t">{[r.roll_no,r.name,r.email,r.branch,r.batch,r.cgpa].map((v,j)=><td key={j} className="p-3">{v}</td>)}<td className="p-3">{r.errors.length?<span className="text-destructive">{r.errors.join('; ')}</span>:<span className="text-success">Valid</span>}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-4"><p className="text-sm">{rows.filter(r=>!r.errors.length).length} valid / {rows.length} rows</p><Button disabled={rows.some(r=>r.errors.length>0)||commit.isPending||commit.isSuccess} onClick={()=>commit.mutate(rows)}>Confirm import</Button></div></>}{preview.isSuccess&&!rows.length&&<p className="mt-4">No rows found. Check the file headers and format.</p>}</>;
}
