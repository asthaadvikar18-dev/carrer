import { request, USE_MOCK } from './client';
export interface Notice {id:number; title:string; text:string; read:boolean;}
export interface Profile {name:string;email:string;branch?:string;batch?:string;cgpa?:number;skills?:string;projects?:string;certifications?:string;website?:string;description?:string;}
export interface Institution {id:number;name:string;tpo:string;status:string;}
const profiles:Record<string,Profile>={
 student:{name:'Ananya Rao',email:'student@demo.edu',branch:'CSE',batch:'2027',cgpa:8.4,skills:'Python, SQL, React, Git',projects:'Campus event management app',certifications:'Python foundations'},
 company:{name:'TechWave Systems',email:'hr@techwave.io',website:'https://example.com',description:'Enterprise software and analytics'},
};
let notices:Notice[]=[{id:1,title:'Winter campus drive',text:'Technical interviews are scheduled for 18 December.',read:false},{id:2,title:'Complete your profile',text:'Keep your skills and resume up to date to improve your matches.',read:false}];
let institutions:Institution[]=[{id:1,name:'Demo Institute of Technology',tpo:'Dr. R. Kulkarni',status:'approved'},{id:2,name:'Government College of Engineering',tpo:'Prof. S. Nair',status:'pending'}];
let announcements=[{id:1,title:'Winter campus drive',text:'Register before 16 December. Bring your college ID and updated resume.'}];
export const resources={
 profile:async(role:string)=>USE_MOCK?{...profiles[role]} as Profile:request<Profile>(role==='student'?'/students/me':'/companies/me'),
 saveProfile:async(role:string,p:Profile)=>{if(USE_MOCK){profiles[role]={...p};return;}await request(role==='student'?'/students/me':'/companies/me',{method:'PUT',body:p});},
 notifications:async()=>USE_MOCK?notices.map(n=>({...n})):request<Notice[]>('/notifications'),
 readNotice:async(id:number)=>{if(USE_MOCK){notices=notices.map(n=>n.id===id?{...n,read:true}:n);return;}await request(`/notifications/${id}/read`,{method:'PATCH'});},
 institutions:async()=>USE_MOCK?institutions.map(i=>({...i})):request<Institution[]>('/admin/institutions'),
 addInstitution:async(name:string,tpo:string)=>{if(USE_MOCK){institutions=[...institutions,{id:institutions.length+1,name,tpo,status:'pending'}];return;}await request('/admin/institutions',{method:'POST',body:{name,tpo}});},
 announcements:async()=>USE_MOCK?[...announcements]:request<typeof announcements>('/tpo/announcements'),
 announce:async(title:string,text:string)=>{if(USE_MOCK){announcements=[...announcements,{id:announcements.length+1,title,text}];return;}await request('/tpo/announcements',{method:'POST',body:{title,text}});},
 authAction:async(action:string,body:Record<string,string>)=>{if(USE_MOCK)return;await request(`/auth/${action}`,{method:'POST',body});},
};
