export async function onRequestPost() {
 return Response.json({success:false,error:"No authorized Hongguo download provider is configured."},{status:501});
}