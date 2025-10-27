import ImageKit from "imagekit";

export const imagekit:ImageKit = new ImageKit({
    publicKey : process.env.PUBLIC_KEY!,
    privateKey : process.env.PRIVATE_KEY!,
    urlEndpoint : process.env.URL_ENDPOINT!
});