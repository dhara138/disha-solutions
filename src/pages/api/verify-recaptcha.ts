/*import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { token } = req.body;
  //const secretKey = process.env.RECAPTCHA_SECRET_KEY; // from your v3 config
  const secretKey = '6LfMm50rAAAAAB1tUGArAcPNH4GRoBJCkZvoRFvu';

  const verifyRes = await fetch(`https://www.google.com/recaptcha/api/siteverify`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `secret=${secretKey}&response=${token}`,
  });

  const verification = await verifyRes.json();
  res.status(200).json(verification);
}*/
