export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, phone, type } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'E-mail é obrigatório' });
    }

    // Log the submission (visible in Vercel logs)
    console.log(`[${type}] New submission:`, { email, phone, timestamp: new Date().toISOString() });

    // TODO: Integrate with your preferred service:
    // - Send email via Resend/SendGrid
    // - Save to a database (Supabase, PlanetScale, etc.)
    // - Forward to a CRM (HubSpot, Pipedrive, etc.)
    // - Send WhatsApp notification via Twilio

    return res.status(200).json({
      success: true,
      message: type === 'newsletter'
        ? 'Inscrito com sucesso!'
        : 'Recebemos seus dados. Entraremos em contato em breve.'
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
