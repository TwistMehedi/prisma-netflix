import { getUploadAuthParams } from "@imagekit/next/server"

export async function GET() {

    const { token, expire, signature } = getUploadAuthParams({
        privateKey: process.env.PRIVATE_KEY as string,
        publicKey: process.env.PUBLIC_KEY as string,
    });

    return Response.json({ token, expire, signature, publicKey: process.env.PUBLIC_KEY })
};