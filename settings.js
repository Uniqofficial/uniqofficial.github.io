// =====================================================================
//  UNIQ STORE SETTINGS  (sirf "..." ke andar wali cheezein badlo)
// =====================================================================
window.SHOP = {
  // Aapki UPI ID (business UPI best hai). Jaise: "uniq@ybl"
  upiId: "mamtabansal6156@okaxis",
  upiName: "Uniq",

  // UPI QR code ki photo : img folder mein "upi-qr.png" daalo, phir yahan "img/upi-qr.png" likho.
  upiQrImage: "",

  // Baad mein Razorpay Payment Page ka link (card/netbanking ke liye). Abhi "" rakho.
  razorpayLink: "",

  // In pincodes pe COD milega. Pehle 3 digit ("110" = poori Delhi) ya poora 6 digit pincode.
  codPincodes: ["110", "121", "122", "201"],

  // Itne rupaye se upar delivery free, warna itni delivery fee
  freeDeliveryAbove: 499,
  deliveryFee: 40,

  // ZAROORI: Google Sheet (Apps Script) ka Web app URL. Isi mein orders aate hain aur yahin se tracking hoti hai.
  orderSheetUrl: "",

  // AASAAN TAREEKA: web3forms.com ki Access Key. Har order aapke email pe aayega (tracking nahi).
  web3formsKey: ""
};
