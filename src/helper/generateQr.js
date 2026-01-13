import QRCode from "qrcode";

export const generateQr = (data) => {
    QRCode.toDataURL(data)
        .then((url) => {
            console.log("QR (Data URL", url);
        })
        .catch(console.error);
}