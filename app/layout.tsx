import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'TokenPilot — AI cost optimizer',description:'Understand your LLM workload and discover opportunities to reduce API costs.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
