export async function onRequestPost() {
 return Response.json({success:false,error:"No authorized Hongguo download provider is configured. Use only an authorized direct video URL or import a local video."},{status:501});
}