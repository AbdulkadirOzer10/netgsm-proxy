export default async function handler(req, res) {
  const { phone, message } = req.query;

  if (!phone || !message) {
    return res.status(400).send("Telefon veya mesaj eksik");
  }

  const usercode = "8503081466";
  const password = "BBA44E";
  const msgheader = "MEDIBEST";

  const url = `https://api.netgsm.com.tr/sms/send/get?usercode=${usercode}&password=${password}&gsmno=${phone}&message=${encodeURIComponent(message)}&msgheader=${encodeURIComponent(msgheader)}&dil=TR`;

  try {
    const response = await fetch(url);
    const text = await response.text();
    res.status(200).send(text);
  } catch (err) {
    res.status(500).send("NetGSM hatası");
  }
}
