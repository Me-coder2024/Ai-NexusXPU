import {createClient} from '@supabase/supabase-js';
const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL;
const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
if(!key)throw new Error('Publishable key is unavailable for this read-only check');
const publicClient=createClient(url,key);
for(const table of ['applications','users','club_tasks','faculty_feedback','intake_limits']){const {data,error}=await publicClient.from(table).select('*').limit(1);console.log(table,error?'public access denied':data?.length?'FAIL: private data exposed':'no public rows');if(data?.length)process.exitCode=1;}
