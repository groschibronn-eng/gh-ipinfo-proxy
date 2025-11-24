export default async function handler(req, res) {
  const token = "dcc1fd52be0a69";

  try {
    const response = await fetch(`https://ipinfo.io/json?token=${token}`);
    const data = await response.json();

    res.status(200).json({
      ip: data.ip || "inconnu",
      city: data.city || "Inconnu",
      country: data.country || "XX"
    });
  } catch (error) {
    res.status(500).json({ ip: "erreur" });
  }
}
