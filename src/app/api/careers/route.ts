import { NextRequest, NextResponse } from "next/server";

export interface CareerPayload {
  fullName: string;
  email: string;
  phone: string;
  targetRole: string;
  portfolioUrl: string;
  message: string;
  companyHoneypot?: string; // Champ anti-spam Honeypot
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<CareerPayload>;

    // 1. Vérification anti-spam Honeypot
    if (body.companyHoneypot && body.companyHoneypot.trim().length > 0) {
      return NextResponse.json(
        {
          success: true,
          message: "Candidature enregistrée.",
        },
        { status: 200 }
      );
    }

    // 2. Validation stricte TypeScript
    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const targetRole = body.targetRole?.trim() ?? "";
    const portfolioUrl = body.portfolioUrl?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (fullName.length < 2) {
      return NextResponse.json(
        {
          success: false,
          error: "Veuillez indiquer votre nom et prénom.",
        },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        {
          success: false,
          error: "Veuillez indiquer une adresse email valide.",
        },
        { status: 400 }
      );
    }

    if (phone.length < 8) {
      return NextResponse.json(
        {
          success: false,
          error: "Veuillez indiquer un numéro de téléphone joignable.",
        },
        { status: 400 }
      );
    }

    if (!targetRole) {
      return NextResponse.json(
        {
          success: false,
          error: "Veuillez sélectionner le poste ou partenariat visé.",
        },
        { status: 400 }
      );
    }

    if (message.length < 15) {
      return NextResponse.json(
        {
          success: false,
          error: "Merci de vous présenter en quelques lignes (minimum 15 caractères).",
        },
        { status: 400 }
      );
    }

    const applicationData = {
      fullName,
      email,
      phone,
      targetRole,
      portfolioUrl: portfolioUrl || "Non renseigné",
      message,
      receivedAt: new Date().toISOString(),
    };

    if (process.env.NODE_ENV !== "production") {
      console.info("[DEALE API /api/careers] Nouvelle candidature reçue :", applicationData);
    }

    // Structure prête à être activée avec Resend via process.env.RESEND_API_KEY
    return NextResponse.json(
      {
        success: true,
        message:
          "Merci pour votre candidature ! L'équipe Deale étudie votre profil et revient vers vous rapidement.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[DEALE API /api/careers] Erreur serveur :", error);
    return NextResponse.json(
      {
        success: false,
        error: "Impossible d'envoyer la candidature pour le moment. Vous pouvez écrire directement à contact@deale.fr.",
      },
      { status: 500 }
    );
  }
}
