import type {Metadata} from 'next';
import Link from 'next/link';
import {services} from '@/lib/content';
import {Arrow,CTA,PageIntro} from '@/components/site';
export const metadata:Metadata={title:'Practices',description:services.map(s=>s.title).join('; '),alternates:{canonical:'/expertise'}};
export default function Expertise(){return <main id="main"><PageIntro label="RBC Enterprise" title="Our expertise" description="Six practices covering business applications, data and AI, networking, cloud, cybersecurity and IT support."/><section className="wrap expertise-detail-index">{services.map(s=><article className="expertise-feature" key={s.slug}><small>{s.number}</small><div><h2><Link href={`/expertise/${s.slug}`}>{s.title}</Link></h2><p>{s.description}</p></div><ul>{s.capabilities.map(c=><li key={c}>{c}</li>)}</ul><Link href={`/expertise/${s.slug}`} aria-label={`Explore ${s.title}`}><Arrow diagonal/></Link></article>)}</section><CTA/></main>;}
