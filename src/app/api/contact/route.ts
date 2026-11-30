import { NextRequest, NextResponse } from "next/server";

export interface ContactPayload {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  needType:
    | "Pack Essentiel"
    | "Pack Business"
    | "Création de SaaS / Sur mesure"
    | "Audit gratuit"
    | "Autre";
  message: string;
  websiteHoneypot?: string; // Champ anti-spam Honeypot
}

const VALID_NEED_TYPES: ContactPayload["needType"][] = [
  "Pack Essentiel",
  "Pack Business",
  "Création de SaaS / Sur mesure",
  "Audit gratuit",
  "Autre",
];

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;

    // 1. Anti-spam Honeypot check (si rempli par un bot, on renvoie un faux succès silencieux)
    if (body.websiteHoneypot && body.websiteHoneypot.trim().length > 0) {
      return NextResponse.json(
        {
          success: true,
          message: "Votre demande a bien été enregistrée.",
        },
        { status: 200 }
      );
    }

    // 2. Validation stricte TypeScript
    const fullName = body.fullName?.trim() ?? "";
    const company = body.company?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const needType = body.needType;
    const message = body.message?.trim() ?? "";

    if (fullName.length < 2) {
      return NextResponse.json(
        {
          success: false,
          error: "Veuillez renseigner votre nom complet (minimum 2 caractères).",
        },
        { status: 400 }
      );
    }

    if (phone.length < 8) {
      return NextResponse.json(
        {
          success: false,
          error: "Veuillez indiquer un numéro de téléphone valide pour être rappelé.",
        },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        {
          success: false,
          error: "Veuillez indiquer une adresse email professionnelle valide.",
        },
        { status: 400 }
      );
    }

    if (!needType || !VALID_NEED_TYPES.includes(needType)) {
      return NextResponse.json(
        {
          success: false,
          error: "Veuillez sélectionner un type de besoin valide dans la liste.",
        },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          success: false,
          error: "Merci de préciser brièvement votre besoin (minimum 10 caractères).",
        },
        { status: 400 }
      );
    }

    // 3. Structure prête pour Resend (via process.env.RESEND_API_KEY)
    const submissionData = {
      fullName,
      company: company || "Non précisé",
      phone,
      email,
      needType,
      message,
      receivedAt: new Date().toISOString(),
    };

    if (process.env.NODE_ENV !== "production") {
      console.info("[DEALE API /api/contact] Nouvelle demande qualifiée reçue :", submissionData);
    }

    // Exemple d'intégration Resend prête à activer :
    // if (process.env.RESEND_API_KEY) {
    //   await fetch("https://api.resend.com/emails", {
    //     method: "POST",
    //     headers: {
    //       Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({
    //       from: "Deale Site Web <notifications@deale.fr>",
    //       to: ["contact@deale.fr"],
    //       reply_to: email,
    //       subject: `[Audit / Contact Deale] ${needType} — ${fullName} (${submissionData.company})`,
    //       text: `Nom: ${fullName}\nEntreprise: ${submissionData.company}\nTéléphone: ${phone}\nEmail: ${email}\nBesoin: ${needType}\n\nMessage:\n${message}`,
    //     }),
    //   });
    // }

    return NextResponse.json(
      {
        success: true,
        message:
          "Votre demande a bien été transmise à l'équipe Deale. Nous vous recontactons sous 24h ouvrées.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[DEALE API /api/contact] Erreur serveur :", error);
    return NextResponse.json(
      {
        success: false,
        error: "Une erreur technique est survenue. Vous pouvez aussi nous appeler directement au 07 46 44 09 01.",
      },
      { status: 500 }
    );
  }
}
