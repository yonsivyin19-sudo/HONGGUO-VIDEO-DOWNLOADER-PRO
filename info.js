export async function onRequestPost({request}) {
 let body; try { body=await request.json(); } catch { return Response.json({success:false,error:"Invalid JSON"},{status:400}); }
 if(!body?.url) return Response.json({success:false,error:"URL is required"},{status:400});
 let u; try {u=new URL(body.url);} catch {return Response.json({success:false,error:"Invalid URL"},{status:400});}
 if(u.protocol!=="https:") return Response.json({success:false,error:"HTTPS URL required"},{status:400});
 return Response.json({success:false,status:"integration_required",message:"No authorized Hongguo API provider is configured. Local video import is available."},{status:501});
}